# Android Device Acceptance — GLC Capture (`0.5.0-beta`)

**Source state:** Beta pre-release. All checks below must be executed on a real Android device (API 26+).
Automated JVM/Robolectric and JSON Schema CI tests validate wire contracts, image/PDF/QR pipelines, and loopback submission HTTP calls; they do **not** prove physical camera optics, hardware GPS accuracy, on-device Indonesian OCR latency, or third-party share targets.

## Installation

- Use an isolated test device (Android 8.0 / API 26+) without sensitive production evidence.
- Download `glc-capture-v0.5.0-beta-arm64-v8a-debug.apk` (modern 64-bit phones), `armeabi-v7a`, or `universal` from GitHub **Releases** and verify against `SHA256SUMS.txt`.
- Or build locally with `./scripts/build-android-debug.sh` (JDK 17+ & Android SDK 36) and install via `adb install -r platforms/android/app/build/outputs/apk/debug/app-arm64-v8a-debug.apk`.
- Debug-signed pre-release APKs are for QA/testing until production keystore secrets (`SIGNING_KEY`, `KEY_STORE_PASSWORD`, `ALIAS`, `KEY_PASSWORD`) are configured.

## Automated CI Android Emulator Smoke Test

Before running manual real-device checks, you can run automated end-to-end smoke tests with screenshot capture on a hardware-accelerated Android Emulator (API 33/34/35) via GitHub Actions:

- **Workflow:** `.github/workflows/android-emulator.yml` (**Actions → Android Emulator Smoke Test → Run workflow**, also triggered on Android PRs).
- **Suite:** `platforms/android/app/src/androidTest/java/com/glcworks/capture/MainActivityEmulatorSmokeTest.kt`.
- **Covered on Emulator:** Cold Personal offline launch (`A01`), CameraX capture on emulated camera + Stamped Preview dialog (`A03`/`A07`), Clean JPEG GPS-EXIF stripping & original SHA-256 immutability (`A06`/`A14`), Offline OCR Models dialog (`A11`), local Check-in/Check-out + FTS4 Library (`A12`/`A16`), `glccapture://managed` explicit consent deep link (`A15`), and real loopback `POST /v1/capture-submissions` → `VERIFIED` → `Verify QR` against `tools/submission-receiver/server.mjs` over `adb reverse tcp:8787 tcp:8787` (`A18`).
- **Artifacts:** Downloads `glc-capture-emulator-report-api-<level>` containing step screenshots (`01`–`08` + final frame), AndroidTest HTML report, receiver log, and `logcat.txt`.
- **Run locally against a connected phone or local AVD:**
  ```bash
  node tools/submission-receiver/server.mjs --port 8787 --public-url http://127.0.0.1:8787 &
  adb reverse tcp:8787 tcp:8787
  ./platforms/android/gradlew -p platforms/android :app:connectedDebugAndroidTest -PdisableAbiSplits
  ```

## Acceptance Journey (`A01`–`A18`)

| ID | Action | Expected |
|---|---|---|
| A01 | Fresh install; launch in airplane mode | Opens instantly without login or network calls |
| A02 | Deny location permission; allow camera | Preview, flip, flash, tap-to-focus, and shutter work; GPS not silently attached |
| A03 | Capture photo | Original saved locally; thumbnail strip updates; app stays responsive |
| A04 | Enable GPS with permission; capture near a window | Fresh fix/accuracy shown; stale fixes are never misrepresented as current |
| A05 | Capture with partial/empty form | Shutter works; forms remain optional in Personal mode |
| A06 | Share **Clean** JPEG, inspect EXIF with another tool | Zero GPS EXIF attributes and zero GLC-generated location stamp |
| A07 | Open **Preview**, then share **Stamped** JPEG | Visible panel matches selected `FormSchema v1` values, timestamp, and GPS |
| A08 | Share **Original** with location EXIF | Privacy warning appears before chooser |
| A09 | Import rotated JPEG/PNG/WebP with GPS (or `ACTION_SEND_MULTIPLE`); share Clean | Upright orientation preserved; GPS EXIF stripped; warning shown that prior printed pixels are not erased |
| A10 | Type notes; trigger **OCR** | Typed notes preserved; raw OCR stored separately in `ocr.text` & `ocr-result.json` |
| A11 | Open **Models**; import `ind.traineddata`/`eng.traineddata` OR opt-in download; enable airplane mode; OCR portrait & landscape Indonesian text photos | Model installs with SHA-256 verification; OCR runs 100% offline on rotated photos |
| A12 | Start personal **Check-in**; relaunch app; **Check-out**; long-press Check-in | Visit history persists with `local_only` status (never claimed server-verified) |
| A13 | Share into mail, chat, and an AI assistant (image, **PDF**, and **IMG + JSON**) | Files open cleanly; observe receiver behavior on multi-part shares |
| A14 | Inspect `original.jpg` hash before and after Clean/Stamped/PDF exports | Original SHA-256 unchanged (`pixel_modified: false`) |
| A15 | Open **Outbox → Load Policy JSON** (`contracts/fixtures/capture-policy-managed.json` with future expiry); test share & **Exit Managed** | Amber **MANAGED** banner appears; restricted external shares are blocked; imported photo rejected by managed policy; **Exit Managed** restores unrestricted Personal mode |
| A16 | Import custom `FormSchema v1` JSON via **+ JSON**; search in **Library** (FTS4) | Custom fields render dynamically; offline search finds form values and OCR text |
| A17 | Scan a QR code via **QR** button | Offline ZXing decodes QR, fills form QR field or starts QR-tagged local visit |
| A18 | Start `node tools/submission-receiver/server.mjs --port 8787` + `adb reverse tcp:8787 tcp:8787`; set **Outbox → Connector URL** to `http://127.0.0.1:8787`; tap **Send Draft** → **Consent & Send** → **Verify QR** | Explicit consent dialog appears; draft becomes `VERIFIED` with `server_submission_id` and opaque `Verify QR` opening receipt URL |

## Evidence to Collect

Android version and device model; app commit SHA / release tag; GPS approximate/precise permission mode; screenshots for A01/A04/A07/A08/A15/A18; sample EXIF dump for A06/A09; synthetic Indonesian OCR sample & transcript for A11; original hashes for A14; and sanitized logcat excerpts if any crash occurs.
