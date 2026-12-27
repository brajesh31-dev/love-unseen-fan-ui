# Integrating Constellation Drawing

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-constellation-drawing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](constellation-drawing.css) and deferred [classic script](constellation-drawing.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stars` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Five fixed decorative points, each point button appends index to ordered history; duplicates allowed and count is number of clicks, not distinct points/edges. A polyline appears after at least two points. Undo pops last; Clear empties sequence. No astronomy, real navigation or chart export.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
