# Integrating Embossed Card

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-embossed-card@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](embossed-card.css) and deferred [classic script](embossed-card.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motif` | `HTMLSelectElement` |  |
| `#stamp` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Sixteen decorative stamp cells. Every click snapshots current array and sets selected motif or clears for Erase; repeated same motif or clearing already empty still adds undo history. Undo restores previous snapshot; no exported stamp or credential.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
