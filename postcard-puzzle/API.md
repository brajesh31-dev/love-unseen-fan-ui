# Postcard Puzzle: native DOM API

[Source](index.html) · [Runtime](postcard-puzzle.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: previous legal board |
| `#reset` | button; no declared attributes | click: restore fixed puzzle/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

Fixed 3×3 sliding puzzle initial sequence1,2,3,4,5,6,7,0,8. Blank native disabled; other tiles all enabled even nonadjacent, handler checks Manhattan adjacency and ignores invalid clicks without snapshot. Legal move stores old board and swaps blank; solved summary exact sequence1…8,0. Solved state still permits legal moves. Undo restores previous board; Reset fixed initial clears history.

History increments legal moves only. Solved board is editable, not locked. Blank guard native only; adjacency checked in handler. No randomized deck or external scoring. Reset restores same one-move fixed sample. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
