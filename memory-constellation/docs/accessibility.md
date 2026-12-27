# Memory Constellation: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native date/text/filter and Pin/Undo. Existing source portrait buttons expose motif and fictional character names, aria-pressed; rebuilt when selection changes, with explicit focus restoration only on clicked motif. Filter redraw and pin/undo redraw do not explicitly restore portrait focus. Text dates and note separate from illustration.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Pin trims note, leaves fields intact and permits duplicates. Selecting motif alone does not pin. Filter count shown/total pinned distinct; Undo global LIFO regardless of date/filter. Failed pin sets status, valid pin/undo update it. Native disabled prevents empty Undo. No real diary, persistence or export. Held for named runtime and artwork link.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
