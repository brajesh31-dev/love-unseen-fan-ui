# Twilight Gradient: visual system and customization

[Stylesheet](../twilight-gradient.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing .paper gradient preview with height160px and inline background, separate literal CSS text card. Preserve wrapping and visible control styles, assess contrast manually. No actual sky image or media generation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native color values and angle0–360. Builds exact string linear-gradient(angledeg, colorA, colorB), assigns to CSS background and writes same literal string to #css text. There is no computed color analysis, real sky simulation, gradient file or export. Native angle360 equivalent visual direction0 while string retains chosen number.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
