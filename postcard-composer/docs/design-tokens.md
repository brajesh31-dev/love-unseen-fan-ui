# Postcard Composer: visual system and customization

[Stylesheet](../postcard-composer.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original paper postcard with inline background and pre-wrapped body. Preserve literal whitespace display, labels and contrast. No generated new postcard artwork, exported sample or external delivery.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native recipient/message fields copied raw textContent to preview, shade changes CSS background. Summary body.length counts UTF-16 code units only, not recipient or words; no readiness validation. Existing Download concatenates recipient newline message as local plaintext, no artwork, network action, sending or actual communication. No download executed during doc or fixture.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
