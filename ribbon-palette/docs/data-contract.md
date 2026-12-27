# Ribbon Palette: actual DOM state and data contract

[Implementation](../ribbon-palette.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#ribbon` | select; no declared attributes | read selected color on Append |
| `#add` | button; no declared attributes | click: append local label with history |
| `#undo` | button; no declared attributes | click: previous array |

- `#ribbon`: Rose (`Rose`), Sky (`Sky`), Pearl (`Pearl`), Indigo (`Indigo`)

## Declared outputs

- `#summary` (span)
- `#ribbons` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private local array of four fictional color labels selected by native select. Append records prior array and adds selected label, repeats allowed. Move up swaps current row with preceding; first row disabled. Undo pops most recent edit restoring order/count. No separate remove, reset except reload, actual textile guidance or export.

## Edge behavior

Choice change alone does not append. Native disabled is raw callback guard for first-row move and empty Undo; do not bypass. Every append/move snapshot, Undo does not restore selector. No actual physical ribbon production or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
