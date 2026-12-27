# Data contract: Constellation Drawing

Five fixed decorative points, each point button appends index to ordered history; duplicates allowed and count is number of clicks, not distinct points/edges. A polyline appears after at least two points. Undo pops last; Clear empties sequence. No astronomy, real navigation or chart export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sky` | `SVGSVGElement` | aria-label=Decorative connected stars |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
