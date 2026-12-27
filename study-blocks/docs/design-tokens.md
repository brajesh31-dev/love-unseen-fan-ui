# Study Blocks: visual system and customization

[Stylesheet](../study-blocks.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three cards with native progress and category/minute text. Preserve explicit over/left readout and native focus, not imply actual measured time or playback.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three native range values0–120, step15, for fixed fictional study category labels. Renderer creates three progress elements each max120/current value and textual minute labels. Summary compares total to fixed120 toy budget: at≤120 displays remaining, >120 excess. Default30 each gives30 MIN LEFT. No real schedule, activity recommendation, music, audio, calendar or timer.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
