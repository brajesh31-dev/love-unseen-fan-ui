# Data contract: Library Shelf

Four fixed invented title/category pairs, read Set by index. Genre/unread filter combines and hides rows without clearing progress; summary count always all four. Mark read/unread toggles one. With unread-only enabled marking read hides that row. No actual books/loans or records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#books` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
