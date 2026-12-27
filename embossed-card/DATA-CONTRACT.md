# Data contract: Embossed Card

Sixteen decorative stamp cells. Every click snapshots current array and sets selected motif or clears for Erase; repeated same motif or clearing already empty still adds undo history. Undo restores previous snapshot; no exported stamp or credential.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stamp` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
