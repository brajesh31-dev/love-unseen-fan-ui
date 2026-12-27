# Sky Tile Mosaic

![Original fan-inspired decorative folio illustration](assets/sky-tile-mosaic.webp)

Toggle decorative night-sky print tiles in a grid and count selected colors.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Twelve private empty cells. Clicking cell assigns currently selected Indigo/Rose/Pearl, replacing prior color if any. Summary counts each of three categories separately; empty cells not listed, sum may be less than12. Clear resets entire array empty and retains selected shade. Native buttons rebuilt and focus restored to clicked cell on paint. No actual sky/color data, manufacture or export.

## Worked interaction

Default Indigo; click first tile, Indigo1. Choose Rose, click second: Indigo1/Rose1. Paint first with Rose: Indigo0/Rose2. Clear all gives0 each. No real mosaic creation.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](sky-tile-mosaic.js), [stylesheet](sky-tile-mosaic.css) and its source illustration path. This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/loveunseen-sky-tile-mosaic@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/loveunseen-sky-tile-mosaic@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
