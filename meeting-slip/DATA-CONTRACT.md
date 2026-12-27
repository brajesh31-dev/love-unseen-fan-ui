# Data contract: Meeting Slip

Four native times map to same-day mock minute windows; overlap max(0,min(end)-max(start)). Reversed or blank window yields Check windows; individual duration clamps reversed to zero or unavailable if missing. Equal endpoints valid zero, touching windows no overlap. No real scheduling, sending, calendar or notifications.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#overlap` | `HTMLParagraphElement` |  |
| `#bars` | `HTMLDivElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
