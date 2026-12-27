# Texture Caption

![Original fan-inspired decorative folio illustration](assets/texture-caption.webp)

Arrange accessible text descriptions for a fictional textured scrapbook; choose a tactile motif and preview both text and pattern.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native decorative motif Dots/Ridges/Waves assigned data-motif attribute and aria-label of texture div; description copied into caption as motif separator and raw description. Summary desc.length UTF-16 code units, no text trimming or required validation. This is CSS decoration and user-entered text, not tactile/material measurements, actual image metadata or accessibility certification.

## Worked interaction

Choose Ridges; existing description retained and caption starts Ridges. Set description Paper surface. (14 code units), summary14 CHARACTERS. Choose Waves, caption updated but count unchanged. Clear description0. No generated image.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](texture-caption.js), [stylesheet](texture-caption.css) and its source illustration path. This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/loveunseen-texture-caption@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/loveunseen-texture-caption@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
