# Integrating Envelope Fold

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-envelope-fold@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](envelope-fold.css) and deferred [classic script](envelope-fold.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#height` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#width` | `HTMLInputElement` | type=range, min=100, max=220 |

Native flap height and paper width rebuild rectangle/path; paper height fixed 100 SVG model units. Text reports width×100 and flap height. Pure decorative geometry, no physical folding instructions, mail or export.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
