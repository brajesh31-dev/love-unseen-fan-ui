# Lamp Proof

![Existing authorized source illustration](assets/lamp-proof.webp)

Adjust illustrated paper preview brightness and compare the resulting text contrast ratio.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Paper model grayscale and ink shade compute sRGB relative luminance ratio with two-decimal display and raw ratio threshold 4.5. Equal colors 1:1. This visual comparison is not a real light meter, lamp hardware, comprehensive accessibility certificate or physical measurement.

Text sheet uses grayscale background and color, ratio shown independently.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](lamp-proof.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#light` | `HTMLInputElement` | type=range, min=0, max=255 |
| `#ink` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sheet` | `HTMLDivElement` |  |
| `#ratio` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-lamp-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper/café/school-note decorative models only.
