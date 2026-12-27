# Data contract: Club Badges

Native selector values map a fictional person to one badge. Assign overwrites previous badge for same key; unchanged selection does not create duplicates. Summary counts keys by Art/Books/Music; Music is category label only, no audio. Existing source HTML names excluded from new strict package; no real students, awards or profile data.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#badges` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
