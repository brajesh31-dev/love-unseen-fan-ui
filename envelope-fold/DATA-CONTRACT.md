# Data contract: Envelope Fold

Native flap height and paper width rebuild rectangle/path; paper height fixed 100 SVG model units. Text reports width×100 and flap height. Pure decorative geometry, no physical folding instructions, mail or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#paper` | `SVGSVGElement` | aria-label=Decorative folded paper preview |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No network, real student/contact data, invitation, payment or persisted records. Shared helper definitions do not imply wired export. User-entered strings are literal text; reload resets local values. [Exact source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
