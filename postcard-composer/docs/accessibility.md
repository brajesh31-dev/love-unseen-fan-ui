# Postcard Composer: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled input/textarea/select use input events. Preview message pre-wrap; readable count independent of shade. Fields remain focusable. Explicit Download is local action only, not Send. Manual chosen background contrast review needed.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native maxlength bounds ordinary editing; JS count UTF-16 (some Unicode visible graphemes count multiple). Title/recipient not included in count. Empty message allowed. Existing optional plaintext download contains only local entered text; no actual output created or message sent.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
