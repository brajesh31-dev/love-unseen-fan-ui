# Envelope Fold

![Existing authorized source illustration](assets/envelope-fold.webp)

Preview a decorative folded-paper avatar, varying flap height and paper proportions.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native flap height and paper width rebuild rectangle/path; paper height fixed 100 SVG model units. Text reports width×100 and flap height. Pure decorative geometry, no physical folding instructions, mail or export.

Centered paper rectangle and triangular flap depiction.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](envelope-fold.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#height` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#width` | `HTMLInputElement` | type=range, min=100, max=220 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#paper` | `SVGSVGElement` | aria-label=Decorative folded paper preview |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-envelope-fold@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper/café/school-note decorative models only.
