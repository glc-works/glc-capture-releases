# Portable contracts — source of truth for all three native apps

- `jsonschema/capture-artifact-v1.schema.json`: media, location, form and org context.
- `jsonschema/ocr-result-v1.schema.json`: OCR text with optional confidence and normalized polygon geometry.
- `jsonschema/form-schema-v1.schema.json`: portable formless capture/form field/overlay template.
- `jsonschema/capture-policy-v1.schema.json`: versioned organization policy, independent of platform.
- `jsonschema/capture-submission-v1.schema.json`: idempotent `POST /v1/capture-submissions` draft payload with explicit user consent.
- `fixtures/`: conformance inputs. Values are **synthetic**, not real capture evidence.

No common UI or platform runtime. Implement codecs in Kotlin, Swift, and ArkTS using each platform's standard JSON APIs. The word `native` refers to each platform's implementation, **not** to a shared binary. Version the schema independently of apps and maintain compatibility tests on all platform CI pipelines.

OCR polygon coordinates: all x/y in 0..1, origin **top-left** of correctly oriented photo; platform adapters MUST normalize orientation and coordinate systems (Apple Vision normally uses bottom-left), preserve original order where meaningful, and explicitly report unavailable confidence instead of inventing it.

Personal vs managed capture semantics are shared. Every server enforces tenant authorization and policy. External clean exports must omit GPS-bearing EXIF and visible stamps; private JSON manifests are only shared with user consent.

Use `python scripts/check-contracts.py` from repository root with the `jsonschema` package installed.
