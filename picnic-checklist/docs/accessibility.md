# Picnic Checklist: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native label-wrapped checkboxes and visible labels; native progress max tracks list size and value done. Checkbox toggles preserve node focus, Add/Reset rebuild without explicit focus restore for old checkboxes. Duplicate labels need row context. No external state announcement.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Add does not clear field; blanks ignored, duplicates accepted. Reset toggles done only. Progress max Math.max(1,length) safe for original nonempty list. No scheduling, real invitation, inventory or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
