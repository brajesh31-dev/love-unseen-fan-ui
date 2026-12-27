# Sky Tile Mosaic: actual DOM state and data contract

[Implementation](../sky-tile-mosaic.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#shade` | select; no declared attributes | read selected shade on tile click |
| `#clear` | button; no declared attributes | click: empty all12 cells |

- `#shade`: Indigo (`Indigo`), Rose (`Rose`), Pearl (`Pearl`)

## Declared outputs

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Twelve private empty cells. Clicking cell assigns currently selected Indigo/Rose/Pearl, replacing prior color if any. Summary counts each of three categories separately; empty cells not listed, sum may be less than12. Clear resets entire array empty and retains selected shade. Native buttons rebuilt and focus restored to clicked cell on paint. No actual sky/color data, manufacture or export.

## Edge behavior

No eraser per-cell, only repaint or Clear all. Repainting same tile same shade leaves count unchanged; not undo. Clear does not reset selected color. No real tile fitting or sky observation, no file output.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
