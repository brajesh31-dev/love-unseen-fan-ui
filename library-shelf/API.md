# Library Shelf: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Four fixed invented title/category pairs, read Set by index. Genre/unread filter combines and hides rows without clearing progress; summary count always all four. Mark read/unread toggles one. With unread-only enabled marking read hides that row. No actual books/loans or records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#genre` | `HTMLSelectElement` |  |
| `#unread` | `HTMLInputElement` | type=checkbox |
| `#books` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#books` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](library-shelf.js)
