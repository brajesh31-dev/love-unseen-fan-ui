# Study Blocks: native DOM API

[Source](index.html) · [Runtime](study-blocks.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=range; min=0; max=120; step=15; value=30 | input: fictional first category minutes |
| `#b` | input; type=range; min=0; max=120; step=15; value=30 | input: fictional second category minutes |
| `#c` | input; type=range; min=0; max=120; step=15; value=30 | input: fictional third category minutes |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#blocks` (div)
- `#status` (p) role=status

Three native range values0–120, step15, for fixed fictional study category labels. Renderer creates three progress elements each max120/current value and textual minute labels. Summary compares total to fixed120 toy budget: at≤120 displays remaining, >120 excess. Default30 each gives30 MIN LEFT. No real schedule, activity recommendation, music, audio, calendar or timer.

Each range independently max120, combined total may reach360; over-budget not blocked, just shown. No actual timing, break, schedule, notifications or music behavior. Summary exactly0 MIN LEFT at equal budget. No download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
