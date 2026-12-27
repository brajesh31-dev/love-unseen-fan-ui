# Envelope Index: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Add trims nonempty title, appends chosen folder record; duplicates allowed, fields retained. View filter hides nonmatching records; summary counts visible cards only. Delete splices actual array index captured by redraw, not filtered-list index. No real correspondence/storage or sending.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#envelopes` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#envelopes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](envelope-index.js)
