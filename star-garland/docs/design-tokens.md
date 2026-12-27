# Star Garland: visual system and customization

[Stylesheet](../star-garland.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Flex-wrap garland on dark blue background with dashed top border and gold28px symbols. Keep labels and total text available even if glyph wraps; no actual sky or material representation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native count2–12 and three fixed patterns. Each render selects pattern array and creates n glyph spans cycling by modulus (single Star only always same symbol). Summary total motif count not individual symbol counts. No actual astronomy, star measurement, decorative construction, audio or export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
