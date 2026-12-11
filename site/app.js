(() => {
  const REPO = 'glc-works/glc-capture-releases';
  const RELEASES_URL = `https://github.com/${REPO}/releases`;
  const FALLBACK_TAG = 'v0.18.0-beta';
  const PLUGIN_CATALOG_DEEPLINK = 'glccapture://plugin?catalog=https://glc-works.github.io/glc-capture-releases/plugins/catalog.json';
  const FDROID_FINGERPRINT = 'C74CB3F12F3B207A51E1299B030385E42B8AAE1A562F45A571ADEE357FE8647C';
  const FDROID_REPO_HTTPS = `https://glc-works.github.io/glc-capture-releases/fdroid/repo?fingerprint=${FDROID_FINGERPRINT}`;
  const OBTAINIUM_APP_CONFIG = {
    id: 'com.glcworks.capture',
    url: `https://github.com/${REPO}`,
    author: 'GLC Works',
    name: 'GLC Capture',
    preferredApkIndex: 0,
    additionalSettings: JSON.stringify({
      includePrereleases: true,
      fallbackToOlderReleases: true,
      verifyLatestTag: false,
      autoApkFilterByArch: true,
      appName: 'GLC Capture',
    }),
  };
  const OBTAINIUM_DEEPLINK = `obtainium://app/${encodeURIComponent(JSON.stringify(OBTAINIUM_APP_CONFIG))}`;
  const OBTAINIUM_QR_DEEPLINK = `obtainium://add/https://github.com/${REPO}`;
  const FALLBACK_ASSETS = {
    arm64: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/glc-capture-${FALLBACK_TAG}-arm64-v8a-release.apk`,
      size: '17.93 MB',
      name: `glc-capture-${FALLBACK_TAG}-arm64-v8a-release.apk`,
    },
    armv7: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/glc-capture-${FALLBACK_TAG}-armeabi-v7a-release.apk`,
      size: '16.01 MB',
      name: `glc-capture-${FALLBACK_TAG}-armeabi-v7a-release.apk`,
    },
    universal: {
      url: `${RELEASES_URL}/download/${FALLBACK_TAG}/glc-capture-${FALLBACK_TAG}-universal-release.apk`,
      size: '38.56 MB',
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
        'GLC Capture adalah kamera lapangan native gratis (tanpa login & 100% offline) dengan stempel waktu presisi di foto maupun video MP4 real-time, Form Studio & No-Code Builder (OCR/QR Auto-Fill, tanda tangan digital, PDF Berita Acara), serta ekosistem plugin JSON tanpa modifikasi APK.',
      hero_cta_primary: 'Unduh Gratis — APK Android (ARM64)',
      hero_cta_secondary: 'Lihat Semua Pilihan',
      spec_offline_label: 'Software Gratis',
      spec_offline_val: '100% offline, tanpa login',
      spec_privacy_label: 'Ekosistem Plugin',
      spec_privacy_val: 'JSON non-APK · BYOR & QR',
      spec_size_label: 'Ukuran APK ARM64',
      spec_size_val: '17.93 MB · Android 8.0+',
      preview_label: 'Simulasi Ekspor Langsung',
      mode_clean: 'Clean',
      mode_stamped: 'Stamped',
      mode_pdf: 'PDF',
      mode_managed: 'Managed',
      pillars_kicker: 'Kenapa GLC Capture',
      pillars_title: 'Kamera timestamp lengkap, Form Studio pintar, & video watermark dalam satu aplikasi.',
      pillars_sub:
        'Tidak memaksa login, tanpa iklan, tetap 100% offline, dan dilengkapi Form Studio + No-Code Builder + video MP4 watermark tanpa bloat FFmpeg.',
      p1_title: 'Timestamp Foto & Video MP4 Real-Time',
      p1_body:
        'Pilih 7 template stempel, atur 4 posisi sudut, ukuran font, opasitas, kompas offline, format 12/24 jam, serta rekam video MP4 ber-watermark langsung di GPU CameraX tanpa FFmpeg.',
      p2_title: 'Form Studio, Auto-Fill & Tanda Tangan',
      p2_body:
        'Isi checklist inspeksi, multi-pilihan, tanda tangan jari, dan multi-foto dalam 1 Field Record. Gunakan 1-tap OCR/QR Auto-Fill atau rancang form baru langsung lewat No-Code Builder.',
      p3_title: 'Privasi Transparan & Mode Managed',
      p3_body:
        'Original selalu utuh ber-SHA-256, ekspor Clean menghapus GPS EXIF, area kota otomatis tampil offline saat GPS aktif, dan sesi Managed Policy hanya aktif dengan izin eksplisit pengguna.',
      f1_title: 'Viewfinder Pro & 7 Template Watermark',
      f1_body:
        'Grid 3×3, timer 3s/10s, rasio 4:3/16:9/1:1/Full, kontrol EV/zoom, kompas kardinal offline, logo kustom, serta Auto-Save salinan berstempel ke Galeri HP.',
      f2_title: 'Form Studio, OCR/QR Auto-Fill & No-Code Builder',
      f2_body:
        'Pilih siklus Auto-Clear per foto atau Sticky Batch. Ekstrak nominal struk, tanggal, jam, atau QR aset otomatis lalu tanda tangani di kanvas jari atau buat template baru berformat JSON.',
      f3_title: 'Video Watermark MP4 (Tanpa FFmpeg)',
      f3_body:
        'Mode VIDEO membakar stempel jam, GPS, kompas, & catatan proyek langsung lewat CameraX OverlayEffect dengan tambahan ukuran APK hanya +33 KB, lengkap dengan pemutar Video offline.',
      f4_title: 'Berita Acara PDF, A4 Report, Excel CSV & ZIP',
      f4_body:
        'Ekspor dokumen Berita Acara PDF lengkap dengan checklist, multi-foto bukti & tanda tangan, atau pilih batch foto di Galeri ke Work Report A4 (1/2/4 foto/hal), CSV, dan ZIP.',
      f5_title: 'Manajemen Proyek, Check-in & Pencarian FTS4',
      f5_body:
        'Kelompokkan hasil tangkapan ke folder Proyek terpisah, catat Check-in/Check-out kunjungan lokal beserta QR, dan cari teks OCR atau isi form secara instan di perangkat.',
      f6_title: 'Ekosistem Plugin JSON & Outbox Idempoten',
      f6_body:
        'Tambahkan workflow baru (Rex, Konstruksi QA, Audit, atau katalog BYOR) tanpa update APK, lalu kirim draft secara aman ke CompanyBook / CommandHub dengan Verification QR.',
      dl_kicker: 'Unduh GLC Capture',
      dl_title: 'Pilih versi APK atau repo update otomatis',
      dl_sub:
        'Unduh langsung via GitHub Releases (dengan checksum SHA-256), atau hubungkan Obtainium & Self-Hosted F-Droid Repo untuk pembaruan otomatis.',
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
      ch_obt_badge: 'Auto-Update GitHub',
      ch_obt_title: 'Install & Update via Obtainium',
      ch_obt_desc: 'Ambil rilis langsung dari GitHub Releases dengan konfigurasi pre-release & filter CPU otomatis.',
      ch_obt_cta: '1-Tap ke Obtainium',
      ch_obt_json: 'Unduh JSON',
      ch_fdroid_badge: 'F-Droid · Droid-ify · Neo Store',
      ch_fdroid_title: 'Self-Hosted F-Droid Repository',
      ch_fdroid_desc: 'Tambahkan repo resmi GLC Capture di F-Droid, Droid-ify, atau Neo Store untuk update otomatis terverifikasi SHA-256.',
      ch_fdroid_cta: 'Buka di F-Droid',
      ch_fdroid_info: 'Panduan Repo',
      ch_fdroid_fp_label: 'Fingerprint SHA-256:',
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
      qr_desc_obtainium: 'Pindai di HP untuk mengimpor GLC Capture langsung ke aplikasi Obtainium.',
      qr_desc_fdroid: 'Pindai dari F-Droid / Droid-ify / Neo Store untuk menambahkan repo resmi GLC Capture.',
      qr_desc_plugin: 'Pindai di HP yang sudah terpasang GLC Capture untuk membuka Katalog Plugin Starter.',
      copy_btn: 'Salin',
      copied_btn: 'Tersalin!',
      qa_notice:
        'Catatan Rilis: GLC Capture gratis digunakan dan seluruh APK publik di atas bertanda tangan release (RSA-4096). Pembaruan berikutnya tersedia otomatis lewat Obtainium, Self-Hosted F-Droid Repo, atau Settings → Software Update.',
      plat_android_status: 'APK Tersedia',
      plat_android_desc: 'Kotlin + CameraX (Foto & Video Watermark tanpa FFmpeg), ARM64 17.93 MB, Form Studio & No-Code Builder, Tesseract OCR, ZXing QR, PDF Berita Acara & Report A4.',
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
      s3_title: 'Rekam Foto/Video, Isi Form & Ekspor PDF',
      s3_body:
        'Ambil foto atau rekam video ber-watermark real-time, isi Form Studio (Auto-Fill OCR/QR + tanda tangan), lalu bagikan Berita Acara PDF, CSV, ZIP, Clean, atau Stamped.',
      contracts_kicker: 'Plugin SDK & Kontrak Terbuka',
      contracts_title: 'Core kamera gratis, ekosistem plugin terbuka berbasis JSON',
      contracts_sub:
        'Siapa pun — tim operasional, pengembang, maupun organisasi — dapat membangun plugin deklaratif non-APK (FormSchema, preset Stempel, ekstraktor OCR/QR, dan konektor Outbox) tanpa perlu mengakses atau memodifikasi kode inti aplikasi.',
      faq_kicker: 'Pertanyaan Umum',
      faq_title: 'Hal yang sering ditanyakan',
      faq0_q: 'Apakah GLC Capture gratis? Apakah open source?',
      faq0_a:
        'GLC Capture 100% gratis untuk diunduh dan dipakai (seperti Rex) tanpa login wajib dan tanpa iklan. Kode inti aplikasi bersifat closed-source milik GLC Works, sementara kontrak Plugin SDK v1 (JSON Schema, preset form/stempel, ekstraktor OCR/QR, dan konektor Outbox) dibuka agar siapa pun bisa membangun plugin di atasnya.',
      faq_updates_q: 'Bagaimana cara mendapatkan update otomatis lewat Obtainium atau F-Droid?',
      faq_updates_a:
        'Gunakan tombol 1-Tap Obtainium (atau impor obtainium.json) untuk melacak rilis langsung dari GitHub, atau tambahkan Self-Hosted F-Droid Repo kami ke aplikasi F-Droid, Droid-ify, maupun Neo Store. Kedua jalur memakai APK yang ditandatangani kunci rilis resmi RSA-4096 yang sama sehingga update mulus tanpa perlu hapus data.',
      faq1_q: 'Apakah saya wajib login atau punya akun GLC?',
      faq1_a:
        'Tidak. Mode Personal bekerja 100% offline tanpa akun, tanpa server, dan tanpa internet. Konektor server di menu Outbox bersifat opsional dan hanya aktif bila Anda sendiri yang mengonfigurasi URL tujuan.',
      faq2_q: 'Apa bedanya ekspor Clean, Stamped, dan Original?',
      faq2_a:
        'Clean menghapus seluruh EXIF GPS, stempel visual, nilai form, dan teks OCR — cocok untuk berbagi secara privat. Stamped merender ringkasan form/waktu/GPS ke panel visual tanpa membawa EXIF GPS. Original membagikan file JPEG asli (aplikasi akan menampilkan peringatan privasi bila mengandung GPS).',
      faq3_q: 'Kenapa paket bahasa OCR tidak langsung dibundel di APK?',
      faq3_a:
        'Agar ukuran APK tetap ramping (~17.8 MB) dan bebas izin jaringan diam-diam. Anda bisa mengimpor file .traineddata sendiri secara offline atau memilih opt-in unduh sekali dari menu Models.',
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
        'GLC Capture is a free, zero-login offline native camera with precision timestamps on photos and real-time MP4 videos (no FFmpeg), a full-screen Form Studio & No-Code Builder (OCR/QR Auto-Fill, digital signature, PDF field reports), and declarative JSON plugins.',
      hero_cta_primary: 'Free Download — Android APK (ARM64)',
      hero_cta_secondary: 'All Download Options',
      spec_offline_label: 'Free Software',
      spec_offline_val: '100% offline, zero login',
      spec_privacy_label: 'Plugin Ecosystem',
      spec_privacy_val: 'Non-APK JSON · BYOR & QR',
      spec_size_label: 'ARM64 APK Size',
      spec_size_val: '17.93 MB · Android 8.0+',
      preview_label: 'Live Export Simulator',
      mode_clean: 'Clean',
      mode_stamped: 'Stamped',
      mode_pdf: 'PDF',
      mode_managed: 'Managed',
      pillars_kicker: 'Why GLC Capture',
      pillars_title: 'Full timestamp camera, smart Form Studio, & watermarked video in one app.',
      pillars_sub:
        'Zero forced sign-in, ad-free, 100% offline-first, and packed with Form Studio + No-Code Builder + zero-FFmpeg MP4 video stamping.',
      p1_title: 'Photo & Real-Time Video Timestamping',
      p1_body:
        'Choose from 7 stamp templates, 4 corners, font scale, opacity, offline compass, 12h/24h time, and GPU-rendered watermarked MP4 video via CameraX OverlayEffect without FFmpeg bloat.',
      p2_title: 'Form Studio, Auto-Fill & Signatures',
      p2_body:
        'Complete checklists, multi-choice fields, finger signatures, and multi-photo Field Records. Run 1-tap OCR/QR Auto-Fill or build custom JSON form templates in-app with the No-Code Builder.',
      p3_title: 'Transparent Privacy & Managed Mode',
      p3_body:
        'Originals remain pixel-untouched with SHA-256 hashes, Clean exports strip GPS EXIF, offline city labels appear automatically when GPS is active, and Managed Policies activate only with explicit consent.',
      f1_title: 'Pro Viewfinder & 7 Live Watermark Templates',
      f1_body:
        'Includes 3×3 grid, 3s/10s timer, 4:3/16:9/1:1/Full aspect ratios, EV & zoom sliders, offline cardinal compass, custom brand logo, and optional Auto-Save to Device Gallery.',
      f2_title: 'Form Studio, OCR/QR Auto-Fill & No-Code Builder',
      f2_body:
        'Switch between Auto-Clear and Sticky Batch per shot. Auto-fill receipt totals, dates, times, and asset QRs offline, sign on canvas, or design and export custom FormSchema v1 templates.',
      f3_title: 'Watermarked MP4 Video (Zero FFmpeg)',
      f3_body:
        'VIDEO mode burns live clock, GPS, compass, and project details straight through CameraX OverlayEffect with only +33 KB APK overhead, plus an offline in-app MP4 player.',
      f4_title: 'Field Record PDF, A4 Reports, Excel CSV & ZIP',
      f4_body:
        'Export structured Field Record PDFs with checklists, evidence photos & signature, or multi-select Gallery batches to A4 PDFs (1/2/4 per page), CSV spreadsheets, and ZIP archives.',
      f5_title: 'Project Folders, Local Visits & FTS4 Search',
      f5_body:
        'Organize captures into Project folders, track offline Check-in/Check-out visits with QR codes, and search OCR text and form entries instantaneously on device.',
      f6_title: 'Open JSON Plugin SDK & Idempotent Outbox',
      f6_body:
        'Add new workflows (Rex receipts, Construction QA, Audits, or BYOR catalogs) without modifying the APK, and submit drafts explicitly to CompanyBook / CommandHub with Verification QR.',
      dl_kicker: 'Download GLC Capture',
      dl_title: 'Pick an APK or auto-update channel',
      dl_sub:
        'Download directly from public GitHub Releases (with SHA-256 checksums), or connect Obtainium & our Self-Hosted F-Droid Repo for automatic updates.',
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
      ch_obt_badge: 'GitHub Auto-Update',
      ch_obt_title: 'Install & Update via Obtainium',
      ch_obt_desc: 'Track GitHub Releases directly with pre-release tracking and automatic CPU architecture filtering.',
      ch_obt_cta: '1-Tap to Obtainium',
      ch_obt_json: 'Download JSON',
      ch_fdroid_badge: 'F-Droid · Droid-ify · Neo Store',
      ch_fdroid_title: 'Self-Hosted F-Droid Repository',
      ch_fdroid_desc: 'Add the official GLC Capture repo to F-Droid, Droid-ify, or Neo Store for SHA-256 verified auto-updates.',
      ch_fdroid_cta: 'Open in F-Droid',
      ch_fdroid_info: 'Repo Guide',
      ch_fdroid_fp_label: 'SHA-256 Fingerprint:',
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
      qr_desc_obtainium: 'Scan on your phone to import GLC Capture straight into Obtainium.',
      qr_desc_fdroid: 'Scan from F-Droid / Droid-ify / Neo Store to subscribe to the official GLC Capture repo.',
      qr_desc_plugin: 'Scan on a phone with GLC Capture installed to open the Starter Plugin Catalog.',
      copy_btn: 'Copy',
      copied_btn: 'Copied!',
      qa_notice:
        'Release Notice: GLC Capture is free software and all public APKs above are release-signed (RSA-4096). Future updates work automatically via Obtainium, our Self-Hosted F-Droid Repo, or Settings → Software Update.',
      plat_android_status: 'APK Ready',
      plat_android_desc: 'Kotlin + CameraX (Photo & Video Watermark without FFmpeg), ARM64 17.93 MB, Form Studio & No-Code Builder, offline Tesseract OCR, ZXing QR, Field Record & A4 PDFs.',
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
      s3_title: 'Capture Photo/Video, Fill Forms & Export PDF',
      s3_body:
        'Snap stamped photos or record live watermarked MP4 videos, complete Form Studio checklists with OCR/QR Auto-Fill & signature, then share Field Record PDFs, CSVs, ZIPs, Clean, or Stamped exports.',
      contracts_kicker: 'Open Plugin SDK & Contracts',
      contracts_title: 'Free native camera core, open JSON plugin ecosystem',
      contracts_sub:
        'Anyone — ops teams, developers, or organizations — can author declarative non-APK plugins (FormSchema, Stamp presets, OCR/QR extractors, and Outbox connectors) without modifying the core app binary.',
      faq_kicker: 'FAQ',
      faq_title: 'Common questions',
      faq0_q: 'Is GLC Capture free? Is it open source?',
      faq0_a:
        'GLC Capture is 100% free software (like Rex) with no forced account and no ads. The core native camera app is closed-source by GLC Works, while the Plugin SDK v1 contracts (JSON Schemas, form/stamp presets, OCR/QR extractors, and Outbox connector specs) are open so anyone can build plugins.',
      faq_updates_q: 'How do automatic updates work with Obtainium or F-Droid?',
      faq_updates_a:
        'Tap 1-Tap to Obtainium (or import obtainium.json) to track GitHub Releases directly, or add our Self-Hosted F-Droid Repo in F-Droid, Droid-ify, or Neo Store. Both channels deliver the same RSA-4096 release-signed APKs for seamless in-place updates.',
      faq1_q: 'Do I need a GLC account or internet connection?',
      faq1_a:
        'No. Personal mode runs 100% offline with zero login and zero background network requests. The Outbox submission connector is strictly optional and only sends when you configure an endpoint and confirm consent.',
      faq2_q: 'What is the difference between Clean, Stamped, and Original exports?',
      faq2_a:
        'Clean strips all GPS EXIF, visual stamps, form fields, and OCR text for private sharing. Stamped renders selected form/time/GPS metadata into a visual panel while stripping GPS EXIF. Original shares the unmodified JPEG after showing a GPS privacy warning.',
      faq3_q: 'Why are OCR language packs not bundled inside the APK?',
      faq3_a:
        'To keep the ARM64 APK lean (~17.8 MB) with zero hidden network fetches. Import local .traineddata files offline or opt in once via the Models menu.',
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
    } else if (target === 'obtainium') {
      payload = OBTAINIUM_QR_DEEPLINK;
      descText = dict.qr_desc_obtainium;
      captionText = 'obtainium://add/github.com/glc-works/glc-capture-releases';
    } else if (target === 'fdroid') {
      payload = FDROID_REPO_HTTPS;
      descText = dict.qr_desc_fdroid;
      captionText = 'glc-works.github.io/glc-capture-releases/fdroid/repo';
    } else if (target === 'plugin') {
      payload = PLUGIN_CATALOG_DEEPLINK;
      descText = dict.qr_desc_plugin;
      captionText = 'glccapture://plugin?catalog=…/catalog.json';
    }

    qrContainer.innerHTML = window.GlcQr.toSvg(payload, { fg: '#111D2A', bg: '#FFFFFF', quiet: 3 });
    if (descEl) descEl.textContent = descText;
    if (captionEl) captionEl.textContent = captionText;
  }

  function wireChannelActions() {
    const obtBtn = document.getElementById('btn-obtainium-install');
    if (obtBtn) obtBtn.href = OBTAINIUM_DEEPLINK;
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

    const heroSpecSize = document.getElementById('hero-spec-size');
    if (heroSpecSize && assets.arm64.size) heroSpecSize.textContent = `${assets.arm64.size} · Android 8.0+`;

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
        signEl.textContent = 'Release-signed (RSA-4096)';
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
    wireChannelActions();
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
