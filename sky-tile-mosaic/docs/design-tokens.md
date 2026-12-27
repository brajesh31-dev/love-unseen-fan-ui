# Sky Tile Mosaic: visual system and customization

[Stylesheet](../sky-tile-mosaic.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square buttons with inline palette background, dark visible character. Keep accessible names and summary, review contrast on chosen shades. Decorative grid only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Twelve private empty cells. Clicking cell assigns currently selected Indigo/Rose/Pearl, replacing prior color if any. Summary counts each of three categories separately; empty cells not listed, sum may be less than12. Clear resets entire array empty and retains selected shade. Native buttons rebuilt and focus restored to clicked cell on paint. No actual sky/color data, manufacture or export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
