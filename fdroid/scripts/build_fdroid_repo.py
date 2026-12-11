#!/usr/bin/env python3
"""Build the self-hosted F-Droid repository for GLC Capture from GitHub Releases.

Reads non-draft releases from ``glc-works/glc-capture-releases``, stages one
universal (or ARM64 fallback) signed APK per versionCode into a temporary
fdroid workspace alongside ``fdroid/metadata/``, runs ``fdroid update`` signed
with the persistent repository keystore from CI secrets, and copies the
generated ``repo/`` directory to ``--output-dir/repo``.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

DEFAULT_REPO = "glc-works/glc-capture-releases"
DEFAULT_REPO_URL = "https://glc-works.github.io/glc-capture-releases/fdroid/repo"
DEFAULT_APP_ID = "com.glcworks.capture"
EXPECTED_FINGERPRINT = "C74CB3F12F3B207A51E1299B030385E42B8AAE1A562F45A571ADEE357FE8647C"


def github_get_json(url: str, token: str | None) -> object:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "glc-capture-fdroid-builder/1.0",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, dest: Path, token: str | None) -> None:
    headers = {"User-Agent": "glc-capture-fdroid-builder/1.0"}
    if token and "api.github.com" in url:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=180) as resp, dest.open("wb") as fh:
        shutil.copyfileobj(resp, fh)


def select_apk_asset(assets: list[dict]) -> dict | None:
    """Pick one signed APK per release (universal preferred, arm64 fallback).

    F-Droid keys package versions by ``versionCode``. Because all ABI splits
    in a given release currently share the same ``versionCode``, shipping the
    signed universal APK supports every Android CPU (64-bit & 32-bit) in one
    clean F-Droid package entry.
    """
    apks = [a for a in assets if str(a.get("name", "")).endswith(".apk")]
    if not apks:
        return None
    for pattern in (
        r"universal-release\.apk$",
        r"arm64-v8a-release\.apk$",
        r"-release\.apk$",
        r"\.apk$",
    ):
        for asset in apks:
            if re.search(pattern, asset["name"], re.IGNORECASE):
                return asset
    return None


def inspect_apk_identity(apk_path: Path) -> tuple[str, int, str] | None:
    try:
        import fdroidserver.common as fdc  # type: ignore

        if fdc.config is None:
            fdc.config = {}
        app_id, ver_code, ver_name = fdc.get_apk_id(str(apk_path))
        return str(app_id), int(ver_code), str(ver_name)
    except Exception as exc:
        print(f"Warning: could not inspect APK {apk_path.name}: {exc}", file=sys.stderr)
        return None


def clean_changelog(body: str, limit: int = 3800) -> str:
    text = (body or "").strip()
    if not text:
        return "Release update for GLC Capture."
    lines = []
    for raw in text.splitlines():
        line = raw.rstrip()
        if line.startswith("## "):
            line = line[3:].strip()
        elif line.startswith("### "):
            line = line[4:].strip()
        lines.append(line)
    out = "\n".join(lines).strip()
    if len(out) > limit:
        out = out[: limit - 3].rstrip() + "..."
    return out + "\n"


def detect_android_sdk() -> str | None:
    for env_key in ("ANDROID_SDK_ROOT", "ANDROID_HOME"):
        val = os.environ.get(env_key, "").strip()
        if val and Path(val).is_dir():
            return val
    for candidate in ("/usr/local/lib/android/sdk", "/opt/android-sdk"):
        if Path(candidate).is_dir():
            return candidate
    return None


def build_config_yml(
    *,
    sdk_path: str | None,
    repo_url: str,
    keystore_path: Path | None,
    keystore_pass: str | None,
    key_pass: str | None,
    key_alias: str | None,
) -> str:
    lines = []
    if sdk_path:
        lines.append(f"sdk_path: {sdk_path}")
    lines.extend(
        [
            f"repo_url: {repo_url}",
            "repo_name: GLC Capture F-Droid Repo",
            "repo_icon: repo_icon.png",
            "repo_description: >-",
            "  Official self-hosted F-Droid repository for GLC Capture (free offline-first field camera with timestamps, Form Studio, OCR/QR & PDF reports).",
            "archive_older: 0",
        ]
    )
    if keystore_path and keystore_pass and key_pass and key_alias:
        # Quote YAML scalars cleanly to survive special characters.
        def yq(val: str) -> str:
            return "'" + val.replace("'", "''") + "'"

        lines.extend(
            [
                f"keystore: {yq(str(keystore_path))}",
                f"keystorepass: {yq(keystore_pass)}",
                f"keypass: {yq(key_pass)}",
                f"repo_keyalias: {yq(key_alias)}",
            ]
        )
    return "\n".join(lines) + "\n"


def verify_repo_output(repo_dir: Path, expected_app_id: str) -> None:
    required = ("index-v1.json", "index-v2.json")
    for rel in required:
        target = repo_dir / rel
        if not target.is_file() or target.stat().st_size == 0:
            raise RuntimeError(f"Missing required F-Droid index file: {target}")

    index_v2 = json.loads((repo_dir / "index-v2.json").read_text(encoding="utf-8"))
    packages = index_v2.get("packages", {})
    if expected_app_id not in packages:
        raise RuntimeError(
            f"Package {expected_app_id} missing from index-v2.json (found: {list(packages.keys())})"
        )
    versions = packages[expected_app_id].get("versions", {})
    if not versions:
        raise RuntimeError(f"No APK versions indexed for {expected_app_id}")
    print(f"Verified index-v2.json: {expected_app_id} with {len(versions)} version(s).")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fdroid-root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--output-dir", type=Path, required=True, help="Output directory (receives repo/)")
    parser.add_argument("--github-repo", default=DEFAULT_REPO)
    parser.add_argument("--repo-url", default=DEFAULT_REPO_URL)
    parser.add_argument("--max-releases", type=int, default=2)
    parser.add_argument("--unsigned", action="store_true", help="Run fdroid update --nosign (dry test only)")
    parser.add_argument("--local-apk", type=Path, action="append", default=[], help="Use local APK(s) instead of fetching GitHub releases")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or None

    keystore_b64 = os.environ.get("FDROID_KEYSTORE_B64", "").strip()
    keystore_pass = os.environ.get("FDROID_KEYSTORE_PASS", "").strip()
    key_pass = os.environ.get("FDROID_KEY_PASS", "").strip() or keystore_pass
    key_alias = os.environ.get("FDROID_KEY_ALIAS", "").strip() or "glc-fdroid-repo"

    if not args.unsigned and not (keystore_b64 and keystore_pass):
        raise RuntimeError(
            "FDROID_KEYSTORE_B64 and FDROID_KEYSTORE_PASS must be set unless --unsigned is passed."
        )

    fdroid_bin = shutil.which("fdroid")
    if not fdroid_bin:
        candidate = Path(sys.executable).parent / "fdroid"
        if candidate.is_file():
            fdroid_bin = str(candidate)
        else:
            raise RuntimeError("`fdroid` executable not found in PATH or Python venv.")

    with tempfile.TemporaryDirectory(prefix="glc-fdroid-") as tmp:
        tmp_path = Path(tmp)
        work = tmp_path / "fdroid-work"
        repo_dir = work / "repo"
        repo_dir.mkdir(parents=True, exist_ok=True)

        # Copy static metadata and repo icon
        shutil.copytree(args.fdroid_root / "metadata", work / "metadata")
        repo_icon_src = args.fdroid_root / "repo_icon.png"
        if repo_icon_src.is_file():
            shutil.copy2(repo_icon_src, work / "repo_icon.png")

        changelog_en_dir = work / "metadata" / DEFAULT_APP_ID / "en-US" / "changelogs"
        changelog_id_dir = work / "metadata" / DEFAULT_APP_ID / "id" / "changelogs"
        changelog_en_dir.mkdir(parents=True, exist_ok=True)
        changelog_id_dir.mkdir(parents=True, exist_ok=True)

        seen_version_codes: set[int] = set()
        staged_count = 0

        if args.local_apk:
            for apk in args.local_apk:
                dest = repo_dir / apk.name
                shutil.copy2(apk, dest)
                staged_count += 1
        else:
            api_url = f"https://api.github.com/repos/{args.github_repo}/releases?per_page=15"
            releases = github_get_json(api_url, token)
            if not isinstance(releases, list):
                raise RuntimeError("Unexpected response from GitHub Releases API.")

            for rel in releases:
                if staged_count >= args.max_releases:
                    break
                if rel.get("draft"):
                    continue
                asset = select_apk_asset(rel.get("assets") or [])
                if not asset:
                    continue
                apk_dest = repo_dir / asset["name"]
                print(f"Downloading {rel.get('tag_name')}: {asset['name']}...")
                download_file(asset["browser_download_url"], apk_dest, token)

                identity = inspect_apk_identity(apk_dest)
                if identity:
                    app_id, ver_code, ver_name = identity
                    if app_id != DEFAULT_APP_ID:
                        print(f"Skipping {asset['name']} (package {app_id} != {DEFAULT_APP_ID})")
                        apk_dest.unlink(missing_ok=True)
                        continue
                    if ver_code in seen_version_codes:
                        print(f"Skipping duplicate versionCode {ver_code} ({asset['name']})")
                        apk_dest.unlink(missing_ok=True)
                        continue
                    seen_version_codes.add(ver_code)
                    note_text = clean_changelog(rel.get("body") or "")
                    (changelog_en_dir / f"{ver_code}.txt").write_text(note_text, encoding="utf-8")
                    (changelog_id_dir / f"{ver_code}.txt").write_text(note_text, encoding="utf-8")
                    print(f"Staged {asset['name']} (versionCode={ver_code}, versionName={ver_name})")

                staged_count += 1

        if staged_count == 0:
            raise RuntimeError("No APKs were staged for the F-Droid repository.")

        keystore_path: Path | None = None
        if not args.unsigned:
            keystore_path = tmp_path / "fdroid-repo.p12"
            keystore_path.write_bytes(base64.b64decode(keystore_b64))
            os.chmod(keystore_path, 0o600)

        sdk_path = detect_android_sdk()
        cfg_text = build_config_yml(
            sdk_path=sdk_path,
            repo_url=args.repo_url,
            keystore_path=keystore_path,
            keystore_pass=keystore_pass if not args.unsigned else None,
            key_pass=key_pass if not args.unsigned else None,
            key_alias=key_alias if not args.unsigned else None,
        )
        cfg_path = work / "config.yml"
        cfg_path.write_text(cfg_text, encoding="utf-8")
        os.chmod(cfg_path, 0o600)

        cmd = [fdroid_bin, "update", "--pretty", "--use-date-from-apk"]
        if args.unsigned:
            cmd.append("--nosign")

        env = os.environ.copy()
        if sdk_path:
            bt_dir = Path(sdk_path) / "build-tools"
            if bt_dir.is_dir():
                versions = sorted([p for p in bt_dir.iterdir() if p.is_dir()])
                if versions:
                    env["PATH"] = f"{versions[-1]}:{env.get('PATH', '')}"

        proc = subprocess.run(
            cmd,
            cwd=work,
            env=env,
            text=True,
            capture_output=True,
            check=False,
        )
        if proc.stdout:
            print(proc.stdout)
        if proc.stderr:
            print(proc.stderr, file=sys.stderr)
        if proc.returncode != 0:
            raise RuntimeError(f"fdroid update failed with exit code {proc.returncode}")

        if not args.unsigned:
            combined_log = f"{proc.stdout}\n{proc.stderr}"
            hex_fp = re.sub(r"[^A-F0-9]", "", EXPECTED_FINGERPRINT.upper())
            found_lines = [
                re.sub(r"[^A-F0-9]", "", line.upper())
                for line in combined_log.splitlines()
            ]
            if not any(hex_fp in line for line in found_lines):
                raise RuntimeError(
                    f"Signed F-Droid index fingerprint did not match expected {EXPECTED_FINGERPRINT}"
                )
            if not (repo_dir / "entry.jar").is_file() or not (repo_dir / "index-v1.jar").is_file():
                raise RuntimeError("Expected signed JAR indexes (entry.jar / index-v1.jar) not generated.")

        verify_repo_output(repo_dir, DEFAULT_APP_ID)

        args.output_dir.mkdir(parents=True, exist_ok=True)
        out_repo = args.output_dir / "repo"
        if out_repo.exists():
            shutil.rmtree(out_repo)
        shutil.copytree(repo_dir, out_repo)
        print(f"F-Droid repository ready at: {out_repo}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
