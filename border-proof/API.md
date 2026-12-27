# Border Proof: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Native width 1–12, style solid/dashed/double, color set CSS border shorthand on proof. Summary width/style uppercase, color not repeated. Decorative preview only, no printing/manufacturing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=1, max=12 |
| `#style` | `HTMLSelectElement` |  |
| `#color` | `HTMLInputElement` | type=color |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#proof` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](border-proof.js)
