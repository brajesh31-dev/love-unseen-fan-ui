# Data contract: Exhibit Layout

Four mock slots start Empty; clicking places selected station, clears previous location of same nonempty station. Existing occupant in target overwritten, not moved elsewhere. Empty clears selected slot; no undo/reset action except reload or placing Empty. Music option is category only. No real event layout, booking or routing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#floor` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
