# Star Garland: native DOM API

[Source](index.html) · [Runtime](star-garland.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#pattern` | select; no declared attributes | input: choose toy symbol sequence |
| `#count` | input; type=range; min=2; max=12; value=6 | input: choose length |

- `#pattern`: Star and moon (`Star and moon`), Star only (`Star only`), Moon and cloud (`Moon and cloud`)

Declared output nodes:

- `#summary` (span)
- `#garland` (div)
- `#status` (p) role=status

Native count2–12 and three fixed patterns. Each render selects pattern array and creates n glyph spans cycling by modulus (single Star only always same symbol). Summary total motif count not individual symbol counts. No actual astronomy, star measurement, decorative construction, audio or export.

Pattern deterministic, starts first pattern symbol at index0; odd count gives extra first symbol for pair patterns. Switching pattern preserves count and rebuilds all. No randomized sky, scientific observation, physical fabrication or download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
