# Envelope Fold: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Native flap height and paper width rebuild rectangle/path; paper height fixed 100 SVG model units. Text reports width×100 and flap height. Pure decorative geometry, no physical folding instructions, mail or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#height` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#width` | `HTMLInputElement` | type=range, min=100, max=220 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#paper` | `SVGSVGElement` | aria-label=Decorative folded paper preview |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](envelope-fold.js)
