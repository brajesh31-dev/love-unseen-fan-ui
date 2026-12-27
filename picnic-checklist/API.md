# Picnic Checklist: native DOM API

[Source](index.html) · [Runtime](picnic-checklist.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | input; maxlength=40; value=Postcards | read trimmed fictional label on Add |
| `#add` | button; no declared attributes | click: append unchecked item |
| `#reset` | button; no declared attributes | click: uncheck all current items |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#items` (div)
- `#progress` (progress)
- `#status` (p) role=status

Private initial list of three fictional unchecked objects. Checkbox change updates underlying done and progress/count without rebuilding. Add trimmed nonempty label, duplicates allowed, initially unchecked; Add rebuilds all rows. Reset unchecks all current items including additions, no deletion or reset original list length. No real event, booking, shopping, preparation, contact or food guidance.

Add does not clear field; blanks ignored, duplicates accepted. Reset toggles done only. Progress max Math.max(1,length) safe for original nonempty list. No scheduling, real invitation, inventory or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
