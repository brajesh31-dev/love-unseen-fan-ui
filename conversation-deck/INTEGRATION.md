# Integrating Conversation Deck

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-conversation-deck@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](conversation-deck.css) and deferred [classic script](conversation-deck.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#done` | `HTMLButtonElement` |  |
| `#skip` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Four fixed benign sample prompt cards and current index. Complete adds current index to Set and advances wrapping; Next advances without marking. Re-completing same prompt does not increment count. Reset clears completion and returns first. No responses recorded, no conversation sent, no audio despite prompt text.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
