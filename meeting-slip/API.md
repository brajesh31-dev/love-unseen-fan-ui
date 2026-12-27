# Meeting Slip: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Four native times map to same-day mock minute windows; overlap max(0,min(end)-max(start)). Reversed or blank window yields Check windows; individual duration clamps reversed to zero or unavailable if missing. Equal endpoints valid zero, touching windows no overlap. No real scheduling, sending, calendar or notifications.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=time |
| `#b` | `HTMLInputElement` | type=time |
| `#c` | `HTMLInputElement` | type=time |
| `#d` | `HTMLInputElement` | type=time |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#overlap` | `HTMLParagraphElement` |  |
| `#bars` | `HTMLDivElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](meeting-slip.js)
