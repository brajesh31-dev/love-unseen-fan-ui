# Integrating Envelope Index

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-envelope-index@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](envelope-index.css) and deferred [classic script](envelope-index.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#envelopes` | `HTMLDivElement` |  |

Add trims nonempty title, appends chosen folder record; duplicates allowed, fields retained. View filter hides nonmatching records; summary counts visible cards only. Delete splices actual array index captured by redraw, not filtered-list index. No real correspondence/storage or sending.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
