# Data contract: Border Proof

Native width 1–12, style solid/dashed/double, color set CSS border shorthand on proof. Summary width/style uppercase, color not repeated. Decorative preview only, no printing/manufacturing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#proof` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
