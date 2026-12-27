# Integrating Lamp Proof

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-lamp-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](lamp-proof.css) and deferred [classic script](lamp-proof.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#light` | `HTMLInputElement` | type=range, min=0, max=255 |
| `#ink` | `HTMLSelectElement` |  |

Paper model grayscale and ink shade compute sRGB relative luminance ratio with two-decimal display and raw ratio threshold 4.5. Equal colors 1:1. This visual comparison is not a real light meter, lamp hardware, comprehensive accessibility certificate or physical measurement.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
