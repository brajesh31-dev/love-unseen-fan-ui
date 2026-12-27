# Cafe Seating: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Three fixed fictional tables capacities 2/4/3. Reserve locally accepts integer 1 through selected capacity only when table empty; second hold rejected, not cumulative. Release zeroes selected table, even already empty. Summary held seats sum; status may remain stale after release. No actual cafe booking, payment or external communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#table` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=number, min=1, max=4 |
| `#book` | `HTMLButtonElement` |  |
| `#tables` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tables` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](cafe-seating.js)
