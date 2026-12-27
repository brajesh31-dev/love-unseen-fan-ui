# Texture Caption: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native select/text use input. Texture carries role img and dynamic aria-label naming motif only, not description; caption separately visible. Summary counts raw text. Native fields persist. Review whether actual assistive technology reads caption appropriately, not automatic guarantee.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Selector changes decorative data attribute, CSS determines pattern, no physical sensing or fabrication. Description text might include spaces and Unicode units counted as JS length. Empty valid; caption still has motif and separator. No image download, metadata preservation or real accessibility claim.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
