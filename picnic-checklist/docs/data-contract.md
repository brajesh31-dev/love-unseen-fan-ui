# Picnic Checklist: actual DOM state and data contract

[Implementation](../picnic-checklist.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | input; maxlength=40; value=Postcards | read trimmed fictional label on Add |
| `#add` | button; no declared attributes | click: append unchecked item |
| `#reset` | button; no declared attributes | click: uncheck all current items |

No native select options.

## Declared outputs

- `#summary` (span)
- `#items` (div)
- `#progress` (progress)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private initial list of three fictional unchecked objects. Checkbox change updates underlying done and progress/count without rebuilding. Add trimmed nonempty label, duplicates allowed, initially unchecked; Add rebuilds all rows. Reset unchecks all current items including additions, no deletion or reset original list length. No real event, booking, shopping, preparation, contact or food guidance.

## Edge behavior

Add does not clear field; blanks ignored, duplicates accepted. Reset toggles done only. Progress max Math.max(1,length) safe for original nonempty list. No scheduling, real invitation, inventory or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
