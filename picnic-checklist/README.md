# Picnic Checklist

![Original fan-inspired decorative folio illustration](assets/picnic-checklist.webp)

Manage sample picnic stationery and hospitality items with editable checklist and progress.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private initial list of three fictional unchecked objects. Checkbox change updates underlying done and progress/count without rebuilding. Add trimmed nonempty label, duplicates allowed, initially unchecked; Add rebuilds all rows. Reset unchecks all current items including additions, no deletion or reset original list length. No real event, booking, shopping, preparation, contact or food guidance.

## Worked interaction

Check first item gives1/3 READY. Enter Paper note and Add gives1/4 READY. Add same label again gives1/5. Uncheck all gives0/5; added items remain.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](picnic-checklist.js), [stylesheet](picnic-checklist.css) and its source illustration path. This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/loveunseen-picnic-checklist@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/loveunseen-picnic-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
