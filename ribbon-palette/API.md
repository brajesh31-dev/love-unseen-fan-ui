# Ribbon Palette: native DOM API

[Source](index.html) · [Runtime](ribbon-palette.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#ribbon` | select; no declared attributes | read selected color on Append |
| `#add` | button; no declared attributes | click: append local label with history |
| `#undo` | button; no declared attributes | click: previous array |

- `#ribbon`: Rose (`Rose`), Sky (`Sky`), Pearl (`Pearl`), Indigo (`Indigo`)

Declared output nodes:

- `#summary` (span)
- `#ribbons` (div)
- `#status` (p) role=status

Private local array of four fictional color labels selected by native select. Append records prior array and adds selected label, repeats allowed. Move up swaps current row with preceding; first row disabled. Undo pops most recent edit restoring order/count. No separate remove, reset except reload, actual textile guidance or export.

Choice change alone does not append. Native disabled is raw callback guard for first-row move and empty Undo; do not bypass. Every append/move snapshot, Undo does not restore selector. No actual physical ribbon production or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
