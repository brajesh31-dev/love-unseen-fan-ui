# Embossed Card: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Sixteen decorative stamp cells. Every click snapshots current array and sets selected motif or clears for Erase; repeated same motif or clearing already empty still adds undo history. Undo restores previous snapshot; no exported stamp or credential.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motif` | `HTMLSelectElement` |  |
| `#stamp` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stamp` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](embossed-card.js)
