# Notebook Layout: visual system and customization

[Stylesheet](../notebook-layout.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper preview with inline width/line-height and original campus stationery layout. Keep text wrapping, readable labels and focus. No actual print calibration or new artwork.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native ranges: width40–100 percentage of host, spacing12–24 mapped to unitless CSS lineHeight (divide by10). Set #page width and lineHeight, summary selected percentage and one-decimal spacing. This is responsive text preview, not physical paper size, print layout measurement, readability score or fabrication.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
