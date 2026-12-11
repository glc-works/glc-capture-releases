# GLC Capture — Free Field Camera & Plugin Ecosystem

**GLC Capture** is a **free**, offline-first native field camera app with an open, declarative **non-APK Plugin Ecosystem**.

- **Landing Page & Downloads:** https://glc-works.github.io/glc-capture-releases/
- **Public APK Releases:** https://github.com/glc-works/glc-capture-releases/releases
- **Obtainium Auto-Update:** Import [`site/obtainium.json`](https://glc-works.github.io/glc-capture-releases/obtainium.json) or point Obtainium to `https://github.com/glc-works/glc-capture-releases`
- **Self-Hosted F-Droid Repo:** `https://glc-works.github.io/glc-capture-releases/fdroid/repo?fingerprint=C74CB3F12F3B207A51E1299B030385E42B8AAE1A562F45A571ADEE357FE8647C` (F-Droid / Droid-ify / Neo Store)
- **Official Starter Plugin Catalog (BYOR):** `https://glc-works.github.io/glc-capture-releases/plugins/catalog.json`

> **Distribution Model:** GLC Capture is free software by GLC Works (core app source code is closed-source). This public repository distributes official APK releases, the landing page, an automated self-hosted F-Droid repository, Obtainium configuration, and the open **Plugin SDK v1** JSON Schemas & starter plugins.

## Plugin SDK v1 (`contracts/`)

Build declarative JSON plugins (`glc.capture.plugin.v1`) bundling:
- **Dynamic Forms** (`form-schema-v1.schema.json`)
- **Visual Stamp Presets** (`stamp_preset` — custom header label, accent color, GPS/timestamp toggles)
- **Offline OCR Field Extractors** (`ocr_extractors` — regex extractors for receipts, invoices, asset IDs)
- **QR Auto-Fill Rules** (`qr_rules` — map scanned QR codes directly into form fields)
- **Explicit Outbox Connectors** (`connector_preset` — HTTPS `POST /v1/capture-submissions` targets with mandatory user consent)

### Schemas Included
- `contracts/jsonschema/capture-plugin-v1.schema.json`
- `contracts/jsonschema/capture-plugin-catalog-v1.schema.json`
- `contracts/jsonschema/form-schema-v1.schema.json`
- `contracts/jsonschema/capture-artifact-v1.schema.json`
- `contracts/jsonschema/ocr-result-v1.schema.json`
- `contracts/jsonschema/capture-policy-v1.schema.json`
- `contracts/jsonschema/capture-submission-v1.schema.json`

### Starter Plugin Examples
- `contracts/fixtures/capture-plugin-rex-expense.json` — Receipt & Expense Capture (OCR total/invoice extraction + QR tax invoice + Rex/CompanyBook draft connector)
- `contracts/fixtures/capture-plugin-construction-qa.json` — Construction & Bridge Field QA (asset QR auto-fill + Site QA stamp + CommandHub draft connector)
- `contracts/fixtures/capture-plugin-catalog.json` — BYOR catalog manifest with SHA-256 verification digests

## Android Device QA Checklist
See [`docs/ANDROID_DEVICE_ACCEPTANCE.md`](docs/ANDROID_DEVICE_ACCEPTANCE.md).
