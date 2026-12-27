# Integrating Border Proof

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-border-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](border-proof.css) and deferred [classic script](border-proof.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=1, max=12 |
| `#style` | `HTMLSelectElement` |  |
| `#color` | `HTMLInputElement` | type=color |

Native width 1–12, style solid/dashed/double, color set CSS border shorthand on proof. Summary width/style uppercase, color not repeated. Decorative preview only, no printing/manufacturing.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
