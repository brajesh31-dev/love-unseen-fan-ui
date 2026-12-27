# Data contract: Conversation Deck

Four fixed benign sample prompt cards and current index. Complete adds current index to Set and advances wrapping; Next advances without marking. Re-completing same prompt does not increment count. Reset clears completion and returns first. No responses recorded, no conversation sent, no audio despite prompt text.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prompt` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
