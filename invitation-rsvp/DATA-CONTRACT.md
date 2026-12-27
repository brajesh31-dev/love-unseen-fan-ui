# Data contract: Invitation RSVP

Generic runtime maps chosen fictional selector key to Yes/Maybe/No. Record overwrites existing reply, summary counts only Yes; Maybe/No still stored row. No delete, export, actual invitation or attendee contact. Fixed source HTML names excluded from strict candidate; do not enter real contacts.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#list` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
