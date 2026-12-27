# Ribbon Palette: visual system and customization

[Stylesheet](../ribbon-palette.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Swatch span with padding14px, colored CSS background, visible label and borders; actual row order and names, not color only. Preserve labels and focus. Decorative palette only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private local array of four fictional color labels selected by native select. Append records prior array and adds selected label, repeats allowed. Move up swaps current row with preceding; first row disabled. Undo pops most recent edit restoring order/count. No separate remove, reset except reload, actual textile guidance or export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
