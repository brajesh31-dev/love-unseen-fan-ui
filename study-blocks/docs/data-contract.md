# Study Blocks: actual DOM state and data contract

[Implementation](../study-blocks.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=range; min=0; max=120; step=15; value=30 | input: fictional first category minutes |
| `#b` | input; type=range; min=0; max=120; step=15; value=30 | input: fictional second category minutes |
| `#c` | input; type=range; min=0; max=120; step=15; value=30 | input: fictional third category minutes |

No native select options.

## Declared outputs

- `#summary` (span)
- `#blocks` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three native range values0–120, step15, for fixed fictional study category labels. Renderer creates three progress elements each max120/current value and textual minute labels. Summary compares total to fixed120 toy budget: at≤120 displays remaining, >120 excess. Default30 each gives30 MIN LEFT. No real schedule, activity recommendation, music, audio, calendar or timer.

## Edge behavior

Each range independently max120, combined total may reach360; over-budget not blocked, just shown. No actual timing, break, schedule, notifications or music behavior. Summary exactly0 MIN LEFT at equal budget. No download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
