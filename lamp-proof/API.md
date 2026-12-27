# Lamp Proof: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Paper model grayscale and ink shade compute sRGB relative luminance ratio with two-decimal display and raw ratio threshold 4.5. Equal colors 1:1. This visual comparison is not a real light meter, lamp hardware, comprehensive accessibility certificate or physical measurement.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#light` | `HTMLInputElement` | type=range, min=0, max=255 |
| `#ink` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sheet` | `HTMLDivElement` |  |
| `#ratio` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](lamp-proof.js)
