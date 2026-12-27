# Postcard Puzzle: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native buttons named Tile N or Blank. Blank disabled, nonadjacent enabled but click handler returns unchanged; not all illegal tiles disabled. Redraw replaces controls without explicit focus restoration. Persistent Undo/Reset; undo native disabled empty. Summary solved/count.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: History increments legal moves only. Solved board is editable, not locked. Blank guard native only; adjacency checked in handler. No randomized deck or external scoring. Reset restores same one-move fixed sample. No export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
