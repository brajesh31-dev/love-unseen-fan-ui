# Memory Constellation

![Original fan-inspired decorative folio illustration](assets/memory-constellation.webp)

Link illustrated memory cards to fictional dates and short personal notes; filter the constellation, reorder entries by date and undo changes.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private selected portrait index and local entries with motive index/date/trimmed note. Pin requires date and nonblank note, appends entry; visible list filters by motif and sorts by date; equal dates preserve insertion order. Undo removes latest inserted entry globally, not latest visible/date-sorted. Filter can hide entries. Exact original runtime embeds franchise character names and CSS references a fixed WebP. Entire control held from strict code-only distribution, source-gallery-only.

## Worked interaction

Use neutral note Paper card and existing fictional date, Pin gives1 SHOWN · 1 PINNED. Select filter Star while default motif Crescent, visible0 pinned1. Select All motifs, then Undo clears pinned. Never add real memories, names, dates or private details; no exporting or copying original portraits.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](memory-constellation.js), [stylesheet](memory-constellation.css) and its source illustration path. This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/loveunseen-memory-constellation@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters and original CSS references a fixed WebP. Existing illustrated source remains unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
