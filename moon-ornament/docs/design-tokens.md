# Moon Ornament: visual system and customization

[Stylesheet](../moon-ornament.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Fixed viewBox240×180 dark rect and pale circle with visual overlay, group rotates around (120,90). Preserve summary and native inputs; no actual celestial imagery or file creation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Selected Full/Crescent/Half and angle0–360 produce decorative original SVG. Rebuild dark background rect and rotating group with light circle; Crescent overlays dark circle and Half overlays a path; Full has no mask. Summary selected name and angle. This is symbolic ornament, not actual phase, sky observation, optics, physical geometry or astronomy forecast.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
