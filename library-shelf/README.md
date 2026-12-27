# Library Shelf

![Existing authorized source illustration](assets/library-shelf.webp)

Filter fictional campus library books by category and toggle their local reading status.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed invented title/category pairs, read Set by index. Genre/unread filter combines and hides rows without clearing progress; summary count always all four. Mark read/unread toggles one. With unread-only enabled marking read hides that row. No actual books/loans or records.

Book cards with category and read/unread button, global progress.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](library-shelf.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#genre` | `HTMLSelectElement` |  |
| `#unread` | `HTMLInputElement` | type=checkbox |
| `#books` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#books` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-library-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper/café/school-note decorative models only.
