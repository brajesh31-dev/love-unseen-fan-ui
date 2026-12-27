# Ribbon Palette

![Original fan-inspired decorative folio illustration](assets/ribbon-palette.webp)

Choose and reorder decorative ribbon swatches with an undoable list.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private local array of four fictional color labels selected by native select. Append records prior array and adds selected label, repeats allowed. Move up swaps current row with preceding; first row disabled. Undo pops most recent edit restoring order/count. No separate remove, reset except reload, actual textile guidance or export.

## Worked interaction

Append default Rose; choose Sky and append second. Move row2 upward; Sky now first. Undo returns Rose first. Undo again removes latest addition, one ribbon remains. No physical material.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](ribbon-palette.js), [stylesheet](ribbon-palette.css) and its source illustration path. This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/loveunseen-ribbon-palette@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/loveunseen-ribbon-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
