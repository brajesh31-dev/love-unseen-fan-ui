# Study Blocks: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native ranges keyboard step15, static progress cards and labeled minutes. Input nodes persist across redraw. Text total remaining/over informs without interpreting color. Category called Music is only an existing text label; never generates, plays or edits audio.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Each range independently max120, combined total may reach360; over-budget not blocked, just shown. No actual timing, break, schedule, notifications or music behavior. Summary exactly0 MIN LEFT at equal budget. No download.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
