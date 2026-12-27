# Integrating Library Shelf

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-library-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](library-shelf.css) and deferred [classic script](library-shelf.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#genre` | `HTMLSelectElement` |  |
| `#unread` | `HTMLInputElement` | type=checkbox |
| `#books` | `HTMLDivElement` |  |

Four fixed invented title/category pairs, read Set by index. Genre/unread filter combines and hides rows without clearing progress; summary count always all four. Mark read/unread toggles one. With unread-only enabled marking read hides that row. No actual books/loans or records.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
