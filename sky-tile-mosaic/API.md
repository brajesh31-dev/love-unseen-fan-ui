# Sky Tile Mosaic: native DOM API

[Source](index.html) · [Runtime](sky-tile-mosaic.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#shade` | select; no declared attributes | read selected shade on tile click |
| `#clear` | button; no declared attributes | click: empty all12 cells |

- `#shade`: Indigo (`Indigo`), Rose (`Rose`), Pearl (`Pearl`)

Declared output nodes:

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p) role=status

Twelve private empty cells. Clicking cell assigns currently selected Indigo/Rose/Pearl, replacing prior color if any. Summary counts each of three categories separately; empty cells not listed, sum may be less than12. Clear resets entire array empty and retains selected shade. Native buttons rebuilt and focus restored to clicked cell on paint. No actual sky/color data, manufacture or export.

No eraser per-cell, only repaint or Clear all. Repainting same tile same shade leaves count unchanged; not undo. Clear does not reset selected color. No real tile fitting or sky observation, no file output.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
