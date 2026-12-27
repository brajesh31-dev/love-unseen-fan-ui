# Twilight Gradient: native DOM API

[Source](index.html) · [Runtime](twilight-gradient.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=color; value=#253453 | input: first CSS color |
| `#b` | input; type=color; value=#eab0c4 | input: second CSS color |
| `#angle` | input; type=range; min=0; max=360; value=90 | input: gradient CSS angle |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#gradient` (div)
- `#css` (p)
- `#status` (p) role=status

Two native color values and angle0–360. Builds exact string linear-gradient(angledeg, colorA, colorB), assigns to CSS background and writes same literal string to #css text. There is no computed color analysis, real sky simulation, gradient file or export. Native angle360 equivalent visual direction0 while string retains chosen number.

String is source CSS declaration value not actual computed style serialization; browser may normalize color strings if reading computed style. No physical twilight/light prediction, real location, colorimeter, material guidance or download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
