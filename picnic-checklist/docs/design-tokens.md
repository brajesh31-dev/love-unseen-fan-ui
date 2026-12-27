# Picnic Checklist: visual system and customization

[Stylesheet](../picnic-checklist.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper list with standard check rows and native progress; use READY summary and visible checked state rather than meter color alone. Ensure labels wrap at narrow widths.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private initial list of three fictional unchecked objects. Checkbox change updates underlying done and progress/count without rebuilding. Add trimmed nonempty label, duplicates allowed, initially unchecked; Add rebuilds all rows. Reset unchecks all current items including additions, no deletion or reset original list length. No real event, booking, shopping, preparation, contact or food guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
