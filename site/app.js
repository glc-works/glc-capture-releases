(() => {
  const REPO = 'glc-works/glc-capture-releases';
  const RELEASES_URL = `https://github.com/${REPO}/releases`;
  const FALLBACK_TAG = 'v0.14.0-beta';
  const PLUGIN_CATALOG_DEEPLINK = 'glccapture://plugin?catalog=https://glc-works.github.io/glc-capture-releases/plugins/catalog.json';
  const FALLBACK_ASSETS = {
    arm64: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/glc-capture-${FALLBACK_TAG}-arm64-v8a-release.apk`,
      size: '17.79 MB',
      name: `glc-capture-${FALLBACK_TAG}-arm64-v8a-release.apk`,
    },
    armv7: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/glc-capture-${FALLBACK_TAG}-armeabi-v7a-release.apk`,
      size: '15.87 MB',
      name: `glc-capture-${FALLBACK_TAG}-armeabi-v7a-release.apk`,
    },
    universal: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/glc-capture-${FALLBACK_TAG}-universal-release.apk`,
      size: '38.42 MB',
      name: `glc-capture-${FALLBACK_TAG}-universal-release.apk`,
    },
    checksums: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/SHA256SUMS.txt`,
      size: 'SHA-256',
      name: 'SHA256SUMS.txt',
    },
  };

  const COPY = {
    id: {
      nav_features: 'Fitur',
      nav_download: 'Unduh',
      nav_guide: 'Cara Pasang',
      nav_contracts: 'Plugin SDK',
      nav_faq: 'FAQ',
      nav_cta: 'Unduh Gratis',
      eyebrow: 'Gratis · Offline-First · Ekosistem Plugin Terbuka',
      hero_title: 'Kamera lapangan gratis dengan ekosistem plugin modular.',
      hero_lead:
        'GLC Capture adalah aplikasi kamera native gratis yang langsung siap pakai tanpa akun dan tanpa internet. Foto asli tetap utuh ber-SHA-256, dilengkapi GPS opsional, OCR & QR lokal, ekspor Clean bebas EXIF, PDF, dan ekosistem plugin deklaratif (Form, Stempel, Ekstraktor OCR/QR, & Konektor) tanpa perlu modifikasi APK.',
      hero_cta_primary: 'Unduh Gratis — APK Android (ARM64)',
      hero_cta_secondary: 'Lihat Semua Pilihan',
      spec_offline_label: 'Software Gratis',
      spec_offline_val: '100% offline, tanpa login',
      spec_privacy_label: 'Ekosistem Plugin',
      spec_privacy_val: 'JSON non-APK · BYOR & QR',
      spec_size_label: 'Ukuran APK ARM64',
      spec_size_val: '17.66 MB · Android 8.0+',
      preview_label: 'Simulasi Ekspor Langsung',
      mode_clean: 'Clean',
      mode_stamped: 'Stamped',
      mode_pdf: 'PDF',
      mode_managed: 'Managed',
      pillars_kicker: 'Kenapa GLC Capture',
      pillars_title: 'Satu instrumen kamera gratis yang berkembang lewat plugin.',
      pillars_sub:
        'Tidak memaksa login, tidak mengunggah foto diam-diam, dan memungkinkan tim atau komunitas menambahkan alur kerja lapangan baru hanya lewat bundel plugin JSON.',
      p1_title: 'Gratis & Langsung Pakai Offline',
      p1_body:
        'Buka aplikasi di mode pesawat sekalipun. Kamera CameraX (flip, flash, tap-to-focus) menyimpan foto asli tanpa mengubah piksel, lengkap dengan sidik jari SHA-256.',
      p2_title: 'Plugin Deklaratif, OCR & QR Lokal',
      p2_body:
        'Pasang plugin workflow (FormSchema, preset Stempel, ekstraktor OCR/QR, dan konektor) via file JSON atau katalog BYOR. Ekstraksi OCR Tesseract & pindai QR ZXing jalan 100% lokal.',
      p3_title: 'Privasi Transparan & Mode Managed',
      p3_body:
        'Ekspor Clean selalu menghapus GPS EXIF dan metadata. Saat perlu kepatuhan organisasi, aktifkan sesi Managed Capture secara eksplisit tanpa mengubah setelan personal Anda.',
      f1_title: 'Lima Format Ekspor dalam Satu Ketukan',
      f1_body:
        'Bagikan Clean JPEG, Stamped JPEG (panel bawah/atas/overlay), Original (dengan peringatan GPS), Scan-to-PDF 1.4 dengan teks OCR yang bisa dicari, atau paket IMG + JSON.',
      f2_title: 'Import Foto Universal & Jujur Sumber',
      f2_body:
        'Terima foto JPEG/PNG/WebP dari galeri atau Share aplikasi lain (termasuk multi-foto). Foto impor selalu ditandai source=imported dan tidak bisa diklaim sebagai bukti Managed.',
      f3_title: 'Check-in / Check-out Kunjungan Lokal',
      f3_body:
        'Catat riwayat kunjungan lapangan beserta GPS dan tag QR secara offline. Status lokal selalu ditampilkan jujur (local_only) sampai diverifikasi server.',
      f4_title: 'Outbox Idempoten & Verification QR',
      f4_body:
        'Antrekan draft ke CompanyBook / Rex, CommandHub, GLC Workspace, atau AI/MCP dengan Idempotency-Key. Pengiriman hanya terjadi atas konfirmasi eksplisit Anda dan menghasilkan Verify QR server.',
      dl_kicker: 'Unduh GLC Capture',
      dl_title: 'Pilih versi APK yang sesuai perangkat Anda',
      dl_sub:
        'Semua paket APK diterbitkan gratis melalui GitHub Releases publik dengan checksum SHA-256 untuk verifikasi integritas.',
      apk_arm64_badge: 'Disarankan',
      apk_arm64_title: 'Android ARM64 (arm64-v8a)',
      apk_arm64_desc: 'Untuk mayoritas HP Android modern 64-bit. Paling ringan & hemat ruang.',
      apk_armv7_badge: '32-bit',
      apk_armv7_title: 'Android ARMv7 (armeabi-v7a)',
      apk_armv7_desc: 'Untuk perangkat Android 32-bit lama.',
      apk_uni_badge: 'Semua CPU',
      apk_uni_title: 'Android Universal APK',
      apk_uni_desc: 'Berisi semua pustaka ABI bila ragu arsitektur perangkat Anda.',
      apk_sha_badge: 'Integritas',
      apk_sha_title: 'Checksums (SHA256SUMS.txt)',
      apk_sha_desc: 'Cocokkan hash SHA-256 file APK setelah unduhan selesai.',
      apk_dl_action: 'Unduh →',
      apk_open_action: 'Buka →',
      meta_version: 'Versi terbaru',
      meta_package: 'Package ID',
      meta_minsdk: 'Minimal OS',
      meta_signing: 'Tanda tangan',
      meta_signing_val: 'Release-signed (RSA-4096)',
      obtainium_label: 'Tautan GitHub Releases / Obtainium:',
      catalog_label: 'Katalog Plugin Starter (BYOR):',
      adb_label: 'Pasang via ADB (USB debugging):',
      qr_title: 'Pindai QR di HP',
      qr_desc_arm64: 'Arahkan kamera HP untuk langsung mengunduh APK ARM64 terbaru.',
      qr_desc_universal: 'Arahkan kamera HP untuk mengunduh APK Universal (semua CPU).',
      qr_desc_plugin: 'Pindai di HP yang sudah terpasang GLC Capture untuk membuka Katalog Plugin Starter.',
      copy_btn: 'Salin',
      copied_btn: 'Tersalin!',
      qa_notice:
        'Catatan Beta: GLC Capture gratis digunakan. APK pre-release saat ini bertanda tangan debug untuk uji pakai harian & QA perangkat; hindari untuk bukti hukum sensitif sebelum rilis release-signed.',
      plat_android_status: 'APK Tersedia',
      plat_android_desc: 'Kotlin + CameraX, ABI splits (ARM64 14.2 MB), Tesseract OCR offline, ZXing QR, PDF 1.4, Managed Mode, Outbox & Plugin Manager.',
      plat_ios_status: 'Build CI Hijau',
      plat_ios_desc: 'Native SwiftUI + AVFoundation + Apple Vision OCR/QR + PDFKit (lulus xcodebuild iOS Simulator CI). TestFlight menyusul.',
      plat_harmony_status: 'Stage-Model M1',
      plat_harmony_desc: 'Native ArkTS/ArkUI API 12 + kontrak JSON lulus CI. Build .hap DevEco & fallback OCR Bahasa Indonesia menyusul.',
      guide_kicker: 'Mulai Cepat',
      guide_title: 'Siap dipakai di HP dalam 3 langkah',
      guide_sub: 'Software gratis tanpa pendaftaran akun. Pasang dan langsung ambil foto atau tambah plugin sesuai kebutuhan.',
      s1_title: 'Unduh & Pasang APK ARM64',
      s1_body:
        'Ketuk tombol Unduh Gratis — APK Android (ARM64) di atas, buka file yang terunduh, lalu izinkan pemasangan aplikasi dari browser Anda.',
      s2_title: 'Tambah Plugin & OCR Offline (Opsional)',
      s2_body:
        'Pasang plugin alur kerja (struk Rex, inspeksi konstruksi, audit, atau katalog BYOR Anda) via menu Plugins, serta aktifkan paket bahasa OCR lokal di menu Models.',
      s3_title: 'Capture, Preview & Bagikan',
      s3_body:
        'Ambil foto, isi form otomatis lewat OCR/QR plugin, tinjau di Preview, lalu bagikan versi Clean, Stamped, PDF, IMG+JSON, atau antrekan ke Outbox.',
      contracts_kicker: 'Plugin SDK & Kontrak Terbuka',
      contracts_title: 'Core kamera gratis, ekosistem plugin terbuka berbasis JSON',
      contracts_sub:
        'Siapa pun — tim operasional, pengembang, maupun organisasi — dapat membangun plugin deklaratif non-APK (FormSchema, preset Stempel, ekstraktor OCR/QR, dan konektor Outbox) tanpa perlu mengakses atau memodifikasi kode inti aplikasi.',
      faq_kicker: 'Pertanyaan Umum',
      faq_title: 'Hal yang sering ditanyakan',
      faq0_q: 'Apakah GLC Capture gratis? Apakah open source?',
      faq0_a:
        'GLC Capture 100% gratis untuk diunduh dan dipakai (seperti Rex) tanpa login wajib dan tanpa iklan. Kode inti aplikasi bersifat closed-source milik GLC Works, sementara kontrak Plugin SDK v1 (JSON Schema, preset form/stempel, ekstraktor OCR/QR, dan konektor Outbox) dibuka agar siapa pun bisa membangun plugin di atasnya.',
      faq1_q: 'Apakah saya wajib login atau punya akun GLC?',
      faq1_a:
        'Tidak. Mode Personal bekerja 100% offline tanpa akun, tanpa server, dan tanpa internet. Konektor server di menu Outbox bersifat opsional dan hanya aktif bila Anda sendiri yang mengonfigurasi URL tujuan.',
      faq2_q: 'Apa bedanya ekspor Clean, Stamped, dan Original?',
      faq2_a:
        'Clean menghapus seluruh EXIF GPS, stempel visual, nilai form, dan teks OCR — cocok untuk berbagi secara privat. Stamped merender ringkasan form/waktu/GPS ke panel visual tanpa membawa EXIF GPS. Original membagikan file JPEG asli (aplikasi akan menampilkan peringatan privasi bila mengandung GPS).',
      faq3_q: 'Kenapa paket bahasa OCR tidak langsung dibundel di APK?',
      faq3_a:
        'Agar ukuran APK tetap ringan (~14 MB) dan bebas izin jaringan diam-diam. Anda bisa mengimpor file .traineddata sendiri secara offline atau memilih opt-in unduh sekali dari menu Models.',
      faq4_q: 'Apakah foto galeri yang diimpor bisa dipakai untuk bukti Managed Capture?',
      faq4_a:
        'Tidak. Sesuai kontrak GLC Capture, foto impor selalu ditandai source=imported dan otomatis ditolak oleh validasi kebijakan Managed Capture agar integritas bukti lapangan tetap jujur.',
      faq5_q: 'Apakah tersedia versi iOS dan HarmonyOS?',
      faq5_a:
        'Build native iOS (SwiftUI + AVFoundation + Vision) dan HarmonyOS NEXT (ArkTS Stage-model) sudah berjalan dan lulus CI internal. Paket siap pasang publik (TestFlight IPA & HarmonyOS HAP) menunggu tahap signing perangkat.',
      footer_note: 'GLC Capture · Free Camera & Plugin Ecosystem · GLC Works',
      footer_releases: 'Unduh Releases',
      footer_repo: 'Plugin SDK & Kontrak',
      footer_spec: 'Katalog Plugin JSON',
      footer_qa: 'Checklist QA Android',
    },
    en: {
      nav_features: 'Features',
      nav_download: 'Download',
      nav_guide: 'Quick Start',
      nav_contracts: 'Plugin SDK',
      nav_faq: 'FAQ',
      nav_cta: 'Free Download',
      eyebrow: 'Free Software · Offline-First · Open Plugin Ecosystem',
      hero_title: 'Free field camera powered by a modular plugin ecosystem.',
      hero_lead:
        'GLC Capture is a free, standalone native camera app with zero login required. Keep immutable SHA-256 originals with optional foreground GPS, offline OCR & QR, EXIF-free Clean exports, searchable PDFs, and declarative non-APK plugins (Forms, Stamp Presets, OCR/QR Extractors, and Connectors).',
      hero_cta_primary: 'Free Download — Android APK (ARM64)',
      hero_cta_secondary: 'All Download Options',
      spec_offline_label: 'Free Software',
      spec_offline_val: '100% offline, zero login',
      spec_privacy_label: 'Plugin Ecosystem',
      spec_privacy_val: 'Non-APK JSON · BYOR & QR',
      spec_size_label: 'ARM64 APK Size',
      spec_size_val: '17.66 MB · Android 8.0+',
      preview_label: 'Live Export Simulator',
      mode_clean: 'Clean',
      mode_stamped: 'Stamped',
      mode_pdf: 'PDF',
      mode_managed: 'Managed',
      pillars_kicker: 'Why GLC Capture',
      pillars_title: 'One free camera instrument that expands through plugins.',
      pillars_sub:
        'No forced sign-in, zero silent uploads, and a clean declarative plugin layer so teams and developers can add new field workflows via JSON bundles.',
      p1_title: 'Free & Instant Offline Capture',
      p1_body:
        'Works in airplane mode from day one. Native CameraX (flip, flash, tap-to-focus) saves pixel-unmodified originals with SHA-256 integrity hashes.',
      p2_title: 'Declarative Plugins, Local OCR & QR',
      p2_body:
        'Install workflow plugins (FormSchema, Stamp presets, OCR/QR field extractors, and connectors) via JSON file or BYOR catalog. Tesseract OCR and ZXing QR run 100% on device.',
      p3_title: 'Explicit Privacy & Managed Isolation',
      p3_body:
        'Clean exports strip GPS EXIF and form metadata by design. Organization Managed Capture policies apply only inside an explicit session and never rewrite personal defaults.',
      f1_title: 'Five Export Formats in One Tap',
      f1_body:
        'Share Clean JPEG, Stamped JPEG (bottom/top/overlay panel), Original (with GPS privacy warning), pure PDF 1.4 with searchable OCR text, or IMG + JSON sidecar packets.',
      f2_title: 'Universal Import with Honest Provenance',
      f2_body:
        'Import JPEG/PNG/WebP from gallery or OS Share (including multi-photo). Imported images always stay source=imported and can never pass managed capture checks.',
      f3_title: 'Local Visit Check-in / Check-out',
      f3_body:
        'Track field visit timestamps, optional GPS, and QR tags completely offline. Local visits explicitly remain local_only until verified by a backend.',
      f4_title: 'Idempotent Outbox & Verification QR',
      f4_body:
        'Stage drafts for CompanyBook / Rex, CommandHub, GLC Workspace, or AI/MCP with Idempotency-Key. Uploads require explicit user consent and render server Verification QRs.',
      dl_kicker: 'Download GLC Capture',
      dl_title: 'Pick the free APK built for your Android device',
      dl_sub:
        'Published directly via public GitHub Releases with SHA-256 checksums so you can verify every binary.',
      apk_arm64_badge: 'Recommended',
      apk_arm64_title: 'Android ARM64 (arm64-v8a)',
      apk_arm64_desc: 'Best for modern 64-bit Android phones. Smallest download (~61% smaller).',
      apk_armv7_badge: '32-bit',
      apk_armv7_title: 'Android ARMv7 (armeabi-v7a)',
      apk_armv7_desc: 'For older 32-bit ARM Android hardware.',
      apk_uni_badge: 'All ABIs',
      apk_uni_title: 'Android Universal APK',
      apk_uni_desc: 'Contains all native ABIs if you are unsure of your CPU architecture.',
      apk_sha_badge: 'Integrity',
      apk_sha_title: 'Checksums (SHA256SUMS.txt)',
      apk_sha_desc: 'Verify the SHA-256 digest of your downloaded APK file.',
      apk_dl_action: 'Download →',
      apk_open_action: 'View →',
      meta_version: 'Latest release',
      meta_package: 'Package ID',
      meta_minsdk: 'Minimum OS',
      meta_signing: 'Signing',
      meta_signing_val: 'Release-signed (RSA-4096)',
      obtainium_label: 'GitHub Releases / Obtainium URL:',
      catalog_label: 'Starter Plugin Catalog (BYOR):',
      adb_label: 'Install via ADB (USB debugging):',
      qr_title: 'Scan on Phone',
      qr_desc_arm64: 'Point your phone camera here to download the latest ARM64 APK directly.',
      qr_desc_universal: 'Point your phone camera here to download the Universal APK (all ABIs).',
      qr_desc_plugin: 'Scan on a phone with GLC Capture installed to open the Starter Plugin Catalog.',
      copy_btn: 'Copy',
      copied_btn: 'Copied!',
      qa_notice:
        'Beta Notice: GLC Capture is free software. Current pre-release APKs are debug-signed for daily testing & device QA; avoid using debug builds for sensitive legal evidence until release-signed.',
      plat_android_status: 'APK Ready',
      plat_android_desc: 'Kotlin + CameraX, ABI splits (ARM64 14.2 MB), offline Tesseract OCR, ZXing QR, PDF 1.4, Managed Mode, Outbox & Plugin Manager.',
      plat_ios_status: 'CI Build Green',
      plat_ios_desc: 'Native SwiftUI + AVFoundation + Apple Vision OCR/QR + PDFKit (passing macOS iOS Simulator CI). TestFlight next.',
      plat_harmony_status: 'Stage-Model M1',
      plat_harmony_desc: 'Native ArkTS/ArkUI API 12 + JSON contracts passing CI. DevEco .hap build & Indonesian OSS OCR next.',
      guide_kicker: 'Quick Start',
      guide_title: 'Up and running in 3 steps',
      guide_sub: 'Free software with zero account registration. Install, capture offline, and add plugins anytime.',
      s1_title: 'Download & Install ARM64 APK',
      s1_body:
        'Tap Free Download — Android APK (ARM64) above, open the downloaded file, and allow installation from your browser.',
      s2_title: 'Add Plugins & Offline OCR (Optional)',
      s2_body:
        'Install workflow plugins (Rex receipts, construction QA, audits, or your own BYOR catalog) via Plugins, and enable local OCR language packs via Models.',
      s3_title: 'Capture, Preview & Share',
      s3_body:
        'Take a photo, let plugin OCR/QR extractors pre-fill fields, inspect in Preview, then share Clean, Stamped, PDF, IMG+JSON, or stage drafts in Outbox.',
      contracts_kicker: 'Open Plugin SDK & Contracts',
      contracts_title: 'Free native camera core, open JSON plugin ecosystem',
      contracts_sub:
        'Anyone — ops teams, developers, or organizations — can author declarative non-APK plugins (FormSchema, Stamp presets, OCR/QR extractors, and Outbox connectors) without modifying the core app binary.',
      faq_kicker: 'FAQ',
      faq_title: 'Common questions',
      faq0_q: 'Is GLC Capture free? Is it open source?',
      faq0_a:
        'GLC Capture is 100% free software (like Rex) with no forced account and no ads. The core native camera app is closed-source by GLC Works, while the Plugin SDK v1 contracts (JSON Schemas, form/stamp presets, OCR/QR extractors, and Outbox connector specs) are open so anyone can build plugins.',
      faq1_q: 'Do I need a GLC account or internet connection?',
      faq1_a:
        'No. Personal mode runs 100% offline with zero login and zero background network requests. The Outbox submission connector is strictly optional and only sends when you configure an endpoint and confirm consent.',
      faq2_q: 'What is the difference between Clean, Stamped, and Original exports?',
      faq2_a:
        'Clean strips all GPS EXIF, visual stamps, form fields, and OCR text for private sharing. Stamped renders selected form/time/GPS metadata into a visual panel while stripping GPS EXIF. Original shares the unmodified JPEG after showing a GPS privacy warning.',
      faq3_q: 'Why are OCR language packs not bundled inside the APK?',
      faq3_a:
        'To keep the ARM64 APK lean (~14 MB) with zero hidden network fetches. Import local .traineddata files offline or opt in once via the Models menu.',
      faq4_q: 'Can imported gallery photos be used as Managed Capture evidence?',
      faq4_a:
        'No. Imported photos always retain source=imported and are rejected by Managed Capture policy validation so evidence provenance stays honest.',
      faq5_q: 'Are iOS and HarmonyOS versions available?',
      faq5_a:
        'Native iOS (SwiftUI + AVFoundation + Vision) and HarmonyOS NEXT (ArkTS Stage-model) builds pass internal CI. Public TestFlight IPA and HarmonyOS HAP distributions are pending hardware signing setup.',
      footer_note: 'GLC Capture · Free Camera & Plugin Ecosystem · GLC Works',
      footer_releases: 'Download Releases',
      footer_repo: 'Plugin SDK & Contracts',
      footer_spec: 'Starter Plugin Catalog',
      footer_qa: 'Android QA Checklist',
    },
  };

  const PREVIEW_MODES = {
    clean: {
      managed: false,
      stamp: false,
      pdf: false,
      chips: [
        { text: 'GPS EXIF: Stripped', cls: 'safe' },
        { text: 'Overlay: None', cls: 'safe' },
        { text: 'Original SHA-256: Unchanged', cls: '' },
      ],
      json: `{
  "schema": "glc.capture.artifact.v1",
  "source": "native_capture",
  "capture_mode": "personal",
  "original": { "pixel_modified": false },
  "location": null,
  "form": null,
  "ocr": { "status": "not_requested", "text": null }
}`,
    },
    stamped: {
      managed: false,
      stamp: true,
      pdf: false,
      chips: [
        { text: 'GPS EXIF: Stripped', cls: 'safe' },
        { text: 'Panel: FormSchema v1', cls: 'safe' },
        { text: 'Original: Untouched', cls: '' },
      ],
      json: `{
  "schema": "glc.capture.artifact.v1",
  "source": "native_capture",
  "capture_mode": "personal",
  "rendered": { "variant": "stamped" },
  "location": { "lat": -6.9147, "lon": 107.6098, "accuracy_m": 8 },
  "form": { "schema_id": "glc.field.inspection", "values": { "site_name": "Jembatan Citarum", "condition": "minor_damage" } }
}`,
    },
    pdf: {
      managed: false,
      stamp: true,
      pdf: true,
      chips: [
        { text: 'PDF 1.4 · 2 Pages', cls: 'safe' },
        { text: 'Page 2: Searchable OCR + Form', cls: 'safe' },
        { text: 'Zero Cloud Conversion', cls: '' },
      ],
      json: `{
  "pdf": "capture.pdf (PDF 1.4 · Direct /DCTDecode JPEG)",
  "page_1": "Upright photo + optional stamp panel",
  "page_2": "Structured FormSchema fields + searchable Tesseract/Vision OCR text",
  "ocr_sidecar": "ocr-result.json (normalized top-left polygons)"
}`,
    },
    managed: {
      managed: true,
      stamp: true,
      pdf: false,
      chips: [
        { text: 'Policy: org_infra_v1', cls: 'warn' },
        { text: 'External Share: Blocked', cls: 'warn' },
        { text: 'Outbox Consent Required', cls: 'safe' },
      ],
      json: `{
  "schema": "glc.capture.artifact.v1",
  "source": "native_capture",
  "capture_mode": "managed",
  "organization": {
    "tenant_id": "org_infra",
    "policy_id": "org_infra_v1"
  },
  "provenance": { "integrity": "hash_only", "server_verified": false }
}`,
    },
  };

  const CONTRACT_SAMPLES = {
    plugin: `{
  "schema": "glc.capture.plugin.v1",
  "plugin_id": "glc.plugin.rex-expense",
  "version": "1.0.0",
  "name": "Rex Receipt & Expense Capture",
  "author": "GLC Works",
  "category": "finance",
  "capabilities": ["form_schema", "stamp_preset", "connector_preset", "qr_rules", "ocr_extractors"],
  "stamp_preset": {
    "header_label": "GLC CAPTURE · REX EXPENSE",
    "accent_hex": "#0F766E",
    "show_gps": false,
    "show_timestamp": true,
    "show_plugin_badge": true
  },
  "ocr_extractors": [
    {
      "field_key": "total_amount",
      "label": "Total / Grand Total",
      "regex": "(?i)(?:GRAND\\\\s*TOTAL|TOTAL)[:\\\\s]*(?:RP\\\\.?\\\\s*)?([0-9][0-9.,]{2,18})",
      "group": 1
    }
  ]
}`,
    artifact: `{
  "schema": "glc.capture.artifact.v1",
  "artifact_id": "cap_01JEXAMPLE00000000000002",
  "source": "native_capture",
  "capture_mode": "personal",
  "created_at_device": "2026-12-04T09:00:00Z",
  "original": {
    "mime": "image/jpeg",
    "sha256": "a8f5f167f44f4964e6c998dee827110c...",
    "pixel_modified": false
  },
  "rendered": { "mime": "image/jpeg", "sha256": "b9e2...", "variant": "stamped" },
  "location": { "lat": -6.9147, "lon": 107.6098, "accuracy_m": 8, "sample_age_ms": 1300, "source": "gps" },
  "form": {
    "schema_id": "glc.field.inspection",
    "schema_version": 1,
    "values": { "site_name": "Jembatan Citarum", "condition": "minor_damage" }
  },
  "ocr": { "status": "completed", "engine": "tesseract4android", "language": "id", "result_ref": "ocr-result.json" },
  "provenance": { "integrity": "hash_only", "server_verified": false },
  "organization": null
}`,
    ocr: `{
  "engine": "tesseract4android",
  "language": "id",
  "model_version": "tessdata_fast-4.1.0",
  "text": "JEMBATAN CITARUM KM 12\\nBAUT EKSPANSI PERLU PENGECEKAN",
  "blocks": [
    {
      "text": "JEMBATAN CITARUM KM 12",
      "confidence": 0.93,
      "polygon": [[0.10, 0.20], [0.58, 0.20], [0.58, 0.27], [0.10, 0.27]]
    }
  ]
}`,
    policy: `{
  "policy_id": "org_infra_inspection_v1",
  "mode": "managed_capture",
  "tenant_id": "org_infra",
  "revision": 2,
  "expires_at": "2026-12-31T14:00:00Z",
  "require_gps": true,
  "maximum_accuracy_m": 20,
  "maximum_location_age_ms": 60000,
  "required_fields": ["site_name", "condition"],
  "allowed_export_variants": ["stamped"],
  "allow_external_share": false
}`,
    submission: `POST /v1/capture-submissions
Idempotency-Key: sub_01JEXAMPLE00000000000001
Authorization: Bearer <session-token>

{
  "schema": "glc.capture.submission.v1",
  "idempotency_key": "sub_01JEXAMPLE00000000000001",
  "target_product": "command_hub",
  "tenant_id": "org_infra",
  "export_variant": "stamped",
  "user_consent": {
    "granted": true,
    "consented_at_device": "2026-12-04T09:01:00Z"
  },
  "artifact": { "...": "glc.capture.artifact.v1" },
  "ocr_result_ref": "ocr-result.json"
}`,
  };

  let currentLang = 'id';
  let activeReleaseTag = FALLBACK_TAG;
  let activeAssets = FALLBACK_ASSETS;
  let activeQrTarget = 'arm64';

  function renderDownloadQr(target = activeQrTarget) {
    activeQrTarget = target;
    document.querySelectorAll('.qr-tab').forEach((btn) => {
      const active = btn.dataset.qrTarget === target;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const qrContainer = document.getElementById('download-qr');
    const descEl = document.getElementById('qr-desc');
    const captionEl = document.getElementById('qr-caption');
    if (!qrContainer || !window.GlcQr) return;

    const dict = COPY[currentLang];
    let payload = activeAssets.arm64.url;
    let descText = dict.qr_desc_arm64;
    let captionText = `${activeReleaseTag} · arm64-v8a · ${activeAssets.arm64.size}`;
    if (target === 'universal') {
      payload = activeAssets.universal.url;
      descText = dict.qr_desc_universal;
      captionText = `${activeReleaseTag} · universal · ${activeAssets.universal.size}`;
    } else if (target === 'plugin') {
      payload = PLUGIN_CATALOG_DEEPLINK;
      descText = dict.qr_desc_plugin;
      captionText = 'glccapture://plugin?catalog=…/catalog.json';
    }

    qrContainer.innerHTML = window.GlcQr.toSvg(payload, { fg: '#111D2A', bg: '#FFFFFF', quiet: 3 });
    if (descEl) descEl.textContent = descText;
    if (captionEl) captionEl.textContent = captionText;
  }

  function setLanguage(lang) {
    currentLang = COPY[lang] ? lang : 'id';
    document.documentElement.lang = currentLang;
    const dict = COPY[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    renderDownloadQr(activeQrTarget);
  }

  function setPreviewMode(mode) {
    const cfg = PREVIEW_MODES[mode] || PREVIEW_MODES.stamped;
    document.querySelectorAll('.mode-tab').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.getElementById('managed-strip').classList.toggle('visible', cfg.managed);
    document.getElementById('stamp-panel').classList.toggle('visible', cfg.stamp);
    document.getElementById('pdf-page-bar').classList.toggle('visible', cfg.pdf);

    const chipsEl = document.getElementById('privacy-bar');
    chipsEl.innerHTML = '';
    cfg.chips.forEach((chip) => {
      const span = document.createElement('span');
      span.className = `privacy-chip ${chip.cls}`.trim();
      span.textContent = chip.text;
      chipsEl.appendChild(span);
    });

    document.getElementById('preview-json').textContent = cfg.json;
  }

  function setContractTab(name) {
    document.querySelectorAll('.contract-tab').forEach((btn) => {
      const active = btn.dataset.contract === name;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.getElementById('contract-code').textContent = CONTRACT_SAMPLES[name] || CONTRACT_SAMPLES.artifact;
  }

  function formatMB(bytes) {
    if (!bytes || Number.isNaN(bytes)) return '';
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function applyReleaseLinks(tag, assets) {
    activeReleaseTag = tag;
    activeAssets = assets;
    document.querySelectorAll('.js-version-tag').forEach((el) => {
      el.textContent = tag;
    });
    const setLink = (id, asset) => {
      const el = document.getElementById(id);
      if (!el || !asset) return;
      el.href = asset.url;
      const sizeEl = el.querySelector('.js-size');
      if (sizeEl && asset.size) sizeEl.textContent = asset.size;
    };
    setLink('dl-hero-arm64', assets.arm64);
    setLink('dl-card-arm64', assets.arm64);
    setLink('dl-card-armv7', assets.armv7);
    setLink('dl-card-universal', assets.universal);
    setLink('dl-card-sha', assets.checksums);

    const heroSize = document.getElementById('hero-arm64-size');
    if (heroSize && assets.arm64.size) heroSize.textContent = `${tag} · ${assets.arm64.size}`;

    const adbCmd = document.getElementById('adb-command');
    if (adbCmd) adbCmd.textContent = `adb install -r ${assets.arm64.name}`;

    renderDownloadQr(activeQrTarget);
  }

  async function hydrateLatestRelease() {
    applyReleaseLinks(FALLBACK_TAG, FALLBACK_ASSETS);
    if (location.protocol === 'file:') return;
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=5`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const list = await res.json();
      const rel = Array.isArray(list) ? list.find((r) => !r.draft && Array.isArray(r.assets) && r.assets.length > 0) : null;
      if (!rel) return;

      const findAsset = (pattern, fallback, keepFallbackSize = false) => {
        const match = rel.assets.find((a) => pattern.test(a.name));
        if (!match) return fallback;
        return {
          url: match.browser_download_url,
          size: keepFallbackSize ? fallback.size : (formatMB(match.size) || fallback.size),
          name: match.name,
        };
      };

      const isSignedRelease = rel.assets.some((a) => a.name.endsWith('-release.apk'));
      const signEl = document.getElementById('meta-signing-value');
      if (signEl && isSignedRelease) {
        signEl.textContent = 'Release-signed';
      }

      applyReleaseLinks(rel.tag_name, {
        arm64: findAsset(/arm64-v8a.*\.apk$/i, FALLBACK_ASSETS.arm64),
        armv7: findAsset(/armeabi-v7a.*\.apk$/i, FALLBACK_ASSETS.armv7),
        universal: findAsset(/universal.*\.apk$/i, FALLBACK_ASSETS.universal),
        checksums: findAsset(/SHA256SUMS\.txt$/i, FALLBACK_ASSETS.checksums, true),
      });
    } catch {
      // Fallback links already applied
    }
  }

  function wireCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetId = btn.getAttribute('data-copy-target');
        const target = document.getElementById(targetId);
        if (!target) return;
        try {
          await navigator.clipboard.writeText(target.textContent.trim());
          btn.textContent = COPY[currentLang].copied_btn;
          setTimeout(() => {
            btn.textContent = COPY[currentLang].copy_btn;
          }, 1600);
        } catch {
          // Clipboard blocked in sandboxed iframe; select text as fallback
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => setPreviewMode(btn.dataset.mode));
    });
    document.querySelectorAll('.contract-tab').forEach((btn) => {
      btn.addEventListener('click', () => setContractTab(btn.dataset.contract));
    });
    document.querySelectorAll('.qr-tab').forEach((btn) => {
      btn.addEventListener('click', () => renderDownloadQr(btn.dataset.qrTarget));
    });
    wireCopyButtons();
    setLanguage('id');
    setPreviewMode('stamped');
    setContractTab('plugin');
    hydrateLatestRelease();
  });
})();
