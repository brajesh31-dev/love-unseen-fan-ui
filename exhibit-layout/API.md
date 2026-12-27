# Exhibit Layout: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Four mock slots start Empty; clicking places selected station, clears previous location of same nonempty station. Existing occupant in target overwritten, not moved elsewhere. Empty clears selected slot; no undo/reset action except reload or placing Empty. Music option is category only. No real event layout, booking or routing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#station` | `HTMLSelectElement` |  |
| `#floor` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#floor` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](exhibit-layout.js)
