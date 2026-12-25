# Sky Tile Mosaic

Toggle decorative night-sky print tiles in a grid and count selected colors.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Sky Tile Mosaic paper craft scene](assets/sky-tile-mosaic.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Tile assignment model and DOM contract](#tile-assignment-model-and-dom-contract)
- [Worked repaint and clear sequence](#worked-repaint-and-clear-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Sky Tile Mosaic is a small 12-cell decorative paper grid, composed of four columns and three rows. Select Indigo, Rose or Pearl from the native Tile shade menu, then activate a tile to assign that shade. Each cell shows an initial and a colored background, while the strip counts the current number of tiles of each shade. The original description uses the word toggle; in this implementation, activating an already colored tile assigns the currently selected value. It does not toggle that tile back to empty. Clear mosaic is the provided all-cell eraser.

At startup all 12 cells are empty, their visible text is a middle dot, and Indigo is the selected shade. The summary is `Indigo: 0 / Rose: 0 / Pearl: 0`. Changing the shade selection alone does not change a single tile. A colored cell remains colored until painted over or the full mosaic is cleared. This is a decorative color assignment exercise, not a drag-painting canvas, actual astronomical map or printable mosaic export.

## Tile assignment model and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#shade` | select | Indigo, Rose, Pearl |
| `#mosaic` | native button grid | 12 tiles in one-based order |
| `#clear` | button | Empty every tile |
| `#summary` | text strip | Indigo / Rose / Pearl counts |
| `#status` | status paragraph | Present, not assigned |

The closure-local array has 12 empty strings at first. The fixed color map is Indigo #465d93, Rose #d69ab4, Pearl #f6e6d8; an empty tile uses #fff. Each draw creates one button per array entry, setting displayed text to the shade's initial or ·, background to its dictionary color or white, and accessible label to Tile plus one-based position and shade name or empty. All tiles are replaced, rather than appended. A click closure captures its array position, reads the current native selection, stores that string and calls the draw function with the clicked index. At the end of draw, focus is given to that new tile button.

The three current counts are calculated independently from actual entries, in the color map's fixed insertion order. Their sum is the number of occupied cells in the normal UI; it is between zero and twelve. Repainting changes one old category and one new category, rather than increasing total occupancy. Repainting with the same color does not affect counts. Clear uses fill('') and draws with no focus index. It does not change the shade menu.

## Worked repaint and clear sequence

| Action | Tile 1 | Tile 2 | Tile 12 | Indigo / Rose / Pearl |
| --- | --- | --- | --- | --- |
| Fresh | empty | empty | empty | 0 / 0 / 0 |
| Activate tile 1 | Indigo | empty | empty | 1 / 0 / 0 |
| Choose Rose; activate tile 2 | Indigo | Rose | empty | 1 / 1 / 0 |
| Activate tile 1 again | Rose | Rose | empty | 0 / 2 / 0 |
| Repeat tile 1 | Rose | Rose | empty | 0 / 2 / 0 |
| Choose Pearl; activate tile 12 | Rose | Rose | Pearl | 0 / 2 / 1 |
| Clear mosaic | empty | empty | empty | 0 / 0 / 0 |

The accessible label on tile1 evolves from Tile 1 empty to Tile 1 Indigo, then Tile 1 Rose. During repaint, the total occupied count stays two. Repeating Rose does not clear tile1 or create a second tile. After clear, the current selection is still Pearl, so activating tile12 immediately writes Pearl into that tile.

For a capacity check, fill every empty tile with one fixed shade. The relevant count becomes 12; painting one of those tiles with a second shade should yield 11 and 1 instead of a 13th entry. The grid remains exactly 12 buttons throughout.

## Keyboard and presentation

The cells are native buttons with full state names, so neither color alone nor the letter initial is the only available label. Use Tab to reach a tile, Enter or Space to assign the shade, then check the newly generated button with the same one-based index retains focus. No custom arrow-key navigation or role=grid keyboard model is supplied. When Clear mosaic is activated, the script does not request a replacement tile focus; it is a static control outside the recreated grid.

The four equal columns use minmax(0,1fr), and each tile has an aspect ratio of one. At narrow widths the main work area stacks; cell geometry remains four-column rather than changing with a selected color. Button hover motion is disabled by the shared reduced-motion rule. The three count labels are ordinary text and the status region is not actively populated. Review contrast and focus visibility on each background, especially Indigo, rather than assume the shared foreground is optimal.

## Limits and review checklist

- No per-tile erase, undo, redo, image export, new shade creation, saved mosaic, or resizing is available.
- The visible state is assignment, not toggle-to-empty; clear affects all cells.
- Count checks must distinguish a repaint from adding an occupied cell.
- Native fixed choices define normal supported data; arbitrary programmatic values are not a public API.
- The existing focused browser fixture assigns Indigo to tile1, Rose to tile2, checks both counts, clears, and checks both zero. The additional repaint, capacity and focus cases here are source-derived checks rather than claims that they are existing hosted assertions.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/sky-tile-mosaic/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`sky-tile-mosaic.css`](sky-tile-mosaic.css) defines the scene and responsive controls, [`sky-tile-mosaic.js`](sky-tile-mosaic.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/sky-tile-mosaic.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/sky-tile-mosaic/` and stop the development server when finished. In the published gallery, select Sky Tile Mosaic and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-sky-tile-mosaic`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/sky-tile-mosaic" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-sky-tile-mosaic/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=sky-tile-mosaic PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
