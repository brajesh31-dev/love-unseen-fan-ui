# Embossed Card

Compose a decorative embossed-card pattern using keyboard-operable cells; undo each stamp.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Embossed Card paper-craft scene](assets/embossed-card.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Stamp history and DOM contract](#stamp-history-and-dom-contract)
- [Worked stamp, erase and undo sequence](#worked-stamp-erase-and-undo-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Embossed Card is a fictional paper-craft pattern editor consisting of sixteen square, keyboard-operable cells in a four-by-four grid. The Stamp selector chooses Star, Moon, Dot or Erase. Activating a cell applies the selected motif to that cell, replaces an existing motif if present, or clears it if Erase is selected. The preview displays characters rather than a physical embossed surface, generated raster artwork, textured SVG or printable die.

The fresh document contains sixteen blanks displayed as small middle dots, the selector initially displays Star, the summary reads `0 STAMPS`, and Undo stamp is disabled. Choose a cell to place a star. Choose another motif and activate that same cell to replace the symbol; the number of occupied cells remains unchanged. Erase turns a stamped cell into a blank. Undo restores the exact prior grid state from the most recent activation, regardless of which motif is currently selected.

The summary counts occupied cells, not the total number of stamping actions. The history includes each cell activation even when the operation makes no visible change, such as erasing an already blank cell or stamping the same motif on an already matching cell. Consequently an Undo operation can restore a visually identical snapshot before reversing an earlier distinct change. This is an actual behavior of the current source, not a promise to remove redundant history entries.

## Stamp history and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#stamp` | native button grid | 16 positions in source order |
| `#motif` | select | Star, Moon, Dot, Erase |
| `#undo` | button | Restores prior full grid snapshot, disabled when history empty |
| `#summary` | textual strip | Number of nonempty cells followed by STAMPS |
| `#status` | status paragraph | Present but not updated |

The model begins as an array of sixteen empty strings. A second array is history. Each redraw recreates a native button for every cell index. Its rendered glyph corresponds to the cell's stored motif, with a middle dot fallback for the blank state:

| Model value | Display glyph |
| --- | --- |
| Star | ★ |
| Moon | ☾ |
| Dot | ● |
| Empty string | · |

The accessible button name includes the one-based cell index and the current stored motif, or blank, such as Cell 1 Star or Cell 1 blank. This distinction enables someone to identify a cell by name without relying exclusively on the visual glyph.

On activation, the handler first copies the whole current grid into the history array, then assigns the currently selected motif or the empty string for Erase. It calls draw with the activated index. Draw reconstructs the button collection, calculates the summary by counting truthy entries, updates the Undo disabled state, and if an index was supplied, explicitly focuses the corresponding replacement node. Undo restores the popped prior snapshot and calls draw without a focus-restoration index. The currently selected motif is not part of the grid history: undo restores cells but leaves the selector choice untouched.

There is no standalone Clear all, Reset or Redo button. To clear the visible pattern one can erase each occupied cell or reload a fresh document. The fixed 16-cell size is part of the implementation rather than a user-configurable grid dimension.

## Worked stamp, erase and undo sequence

Start with Star selected. Activate Cell 1 blank. The first button shows ★ and has accessible name Cell 1 Star. The summary is 1 STAMPS and the replacement button receives focus. Select Moon, activate cell1 again, and the first button becomes ☾. Its name is Cell 1 Moon but the occupied count remains one.

Select Dot, activate cell16, and the grid contains a Moon at the first position and a filled-dot stamp at the last. The summary is 2 STAMPS. Choose Erase and activate cell1; the first position becomes blank, the last remains Dot and the summary reads1 STAMPS. Activate cell1 again with Erase still selected. Visually the grid is unchanged, but another snapshot is recorded.

Undo once: because the last operation was erasing an already empty cell, the restored grid is still visually identical and contains only the Dot. Undo again: the previous Moon at cell1 is restored, making two occupied cells. Undo again removes the Dot at cell16; only the Moon remains. Undo again restores the original Star at cell1; the count remains one because the previous change was motif replacement. Undo once more restores all blanks and disables Undo.

When checking this sequence, distinguish actual cell content, the occupied count and history availability. Undo does not always reduce the occupied count: a replacement preserves it, and undoing an erase can increase it. No sound or physical tactile sensation is implied by the word stamp.

## Keyboard and presentation

The native cell buttons support activation with Enter or Space. Each has a name describing its index and current motif. Selecting a stamp and activating a cell rebuilds the grid but explicitly restores focus to the corresponding new button, which permits repeated keyboard activation at that position. There is no specialized directional-grid or roving-tabindex navigation. Undo recreates the cell nodes without that focus-restoration argument; the Undo control may become disabled when history empties.

The grid appears before the stamp select in normal document order. A keyboard user can navigate back to the desired cell after changing the selector. The status paragraph is unused, and the summary is not explicitly a live region. The accessible names and plain text summary make state discoverable, but these alone do not guarantee automatic announcements across all assistive technologies.

The CSS grid uses four equal columns and square paper-colored buttons with glyph typography. The work region stacks at narrow widths and includes visible focus and reduced-motion styles. Selected motifs are immediate text changes and do not require motion. The preview is not a physical embossing machine, Braille substitute or precise print template.

## Limits and review checklist

- Verify sixteen cells and blank labels, Star/Moon/Dot placement, replacement without count increment, erase with decrement, no-op erase history, multi-step undo, disabled empty-history undo and focus after stamping.
- Distinguish occupied-cell count from history count. Undo of erasure may increase the occupied count, and undo of repeated same-state actions may appear unchanged.
- The existing browser fixture presses Enter on Cell 1 blank, verifies1 STAMPS and undoes to0 STAMPS. Other motif history, focus and no-op examples are supplemental review scenarios, not all already asserted by that hosted test.
- No custom grid size, multi-select, brush drag, clear-all, redo, text export, local file save, sound generation or external service is present. Reload recreates the initial pattern; do not use real personal content.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/embossed-card/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`embossed-card.css`](embossed-card.css) defines the scene and responsive controls, [`embossed-card.js`](embossed-card.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/embossed-card.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/embossed-card/` and stop the development server when finished. In the published gallery, select Embossed Card and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-embossed-card`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/embossed-card" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-embossed-card/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=embossed-card PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
