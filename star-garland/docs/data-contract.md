# Star Garland: actual DOM state and data contract

[Implementation](../star-garland.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#pattern` | select; no declared attributes | input: choose toy symbol sequence |
| `#count` | input; type=range; min=2; max=12; value=6 | input: choose length |

- `#pattern`: Star and moon (`Star and moon`), Star only (`Star only`), Moon and cloud (`Moon and cloud`)

## Declared outputs

- `#summary` (span)
- `#garland` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native count2–12 and three fixed patterns. Each render selects pattern array and creates n glyph spans cycling by modulus (single Star only always same symbol). Summary total motif count not individual symbol counts. No actual astronomy, star measurement, decorative construction, audio or export.

## Edge behavior

Pattern deterministic, starts first pattern symbol at index0; odd count gives extra first symbol for pair patterns. Switching pattern preserves count and rebuilds all. No randomized sky, scientific observation, physical fabrication or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
