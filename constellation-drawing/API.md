# Constellation Drawing: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Five fixed decorative points, each point button appends index to ordered history; duplicates allowed and count is number of clicks, not distinct points/edges. A polyline appears after at least two points. Undo pops last; Clear empties sequence. No astronomy, real navigation or chart export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stars` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sky` | `SVGSVGElement` | aria-label=Decorative connected stars |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](constellation-drawing.js)
