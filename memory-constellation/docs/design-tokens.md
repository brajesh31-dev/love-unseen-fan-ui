# Memory Constellation: visual system and customization

[Stylesheet](../memory-constellation.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing source portrait sprite and cards with fixed WebP paths and pin animation; original media stays source-gallery-only. Preserve source rights and do not extract or recreate portraits. Existing CSS responsive motif grid and reduced-motion preference integration; reading order and accessible labels require browser review.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private selected portrait index and local entries with motive index/date/trimmed note. Pin requires date and nonblank note, appends entry; visible list filters by motif and sorts by date; equal dates preserve insertion order. Undo removes latest inserted entry globally, not latest visible/date-sorted. Filter can hide entries. Exact original runtime embeds franchise character names and CSS references a fixed WebP. Entire control held from strict code-only distribution, source-gallery-only.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
