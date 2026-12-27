# Postcard Puzzle: visual system and customization

[Stylesheet](../postcard-puzzle.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column square purple tile grid with numeric labels. Blank explicitly named, do not infer legality solely from color. Verify keyboard focus after legal move/rebuild. No actual postcard creation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 3×3 sliding puzzle initial sequence1,2,3,4,5,6,7,0,8. Blank native disabled; other tiles all enabled even nonadjacent, handler checks Manhattan adjacency and ignores invalid clicks without snapshot. Legal move stores old board and swaps blank; solved summary exact sequence1…8,0. Solved state still permits legal moves. Undo restores previous board; Reset fixed initial clears history.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
