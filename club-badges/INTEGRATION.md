# Integrating Club Badges

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-club-badges@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](club-badges.css) and deferred [classic script](club-badges.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLSelectElement` |  |
| `#badge` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |

Native selector values map a fictional person to one badge. Assign overwrites previous badge for same key; unchanged selection does not create duplicates. Summary counts keys by Art/Books/Music; Music is category label only, no audio. Existing source HTML names excluded from new strict package; no real students, awards or profile data.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
