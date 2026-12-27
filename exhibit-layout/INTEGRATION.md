# Integrating Exhibit Layout

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-exhibit-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](exhibit-layout.css) and deferred [classic script](exhibit-layout.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#station` | `HTMLSelectElement` |  |
| `#floor` | `HTMLDivElement` |  |

Four mock slots start Empty; clicking places selected station, clears previous location of same nonempty station. Existing occupant in target overwritten, not moved elsewhere. Empty clears selected slot; no undo/reset action except reload or placing Empty. Music option is category only. No real event layout, booking or routing.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
