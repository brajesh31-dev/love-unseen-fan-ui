# Postcard Puzzle: actual DOM state and data contract

[Implementation](../postcard-puzzle.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: previous legal board |
| `#reset` | button; no declared attributes | click: restore fixed puzzle/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 3×3 sliding puzzle initial sequence1,2,3,4,5,6,7,0,8. Blank native disabled; other tiles all enabled even nonadjacent, handler checks Manhattan adjacency and ignores invalid clicks without snapshot. Legal move stores old board and swaps blank; solved summary exact sequence1…8,0. Solved state still permits legal moves. Undo restores previous board; Reset fixed initial clears history.

## Edge behavior

History increments legal moves only. Solved board is editable, not locked. Blank guard native only; adjacency checked in handler. No randomized deck or external scoring. Reset restores same one-move fixed sample. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
