# Postcard Puzzle

Solve a three-by-three sliding paper postcard motif puzzle; undo moves or reset.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Postcard Puzzle scene](assets/postcard-puzzle.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Puzzle state and DOM contract](#puzzle-state-and-dom-contract)
- [Worked move and undo sequence](#worked-move-and-undo-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Postcard Puzzle is a small deterministic three-by-three sliding number-tile puzzle placed in the twilight-journal paper scene. Its actual board displays numbers one through eight and one tile labeled Blank. The greeting illustration above the work area is decorative and separate from the numbered grid; the tiles do not move cropped parts of that illustration. A valid move slides a number into an adjacent blank position, and the previous position becomes blank. Invalid moves do not alter the board or the move history.

The fresh board is almost solved:

```text
1 2 3
4 5 6
7 _ 8
```

The summary is 0 MOVES, Undo move is disabled, and the Blank tile is a disabled button. Choose Tile 8 and the bottom row becomes 7 8 _, solving the puzzle with a single move. The summary changes to SOLVED rather than showing the number of moves. This solved state is a text result, not a terminal lock: the user can still make another legal move, undo or reset.

Reset puzzle returns to the same fixed starting board, not a random scramble. No timer, score history, hint generator, level or difficulty configuration is present.

## Puzzle state and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#tiles` | button grid | Recreates nine buttons from current board |
| `#undo` | button | Restores last pre-move snapshot; disabled when history empty |
| `#reset` | button | Copies fixed initial board and clears history |
| `#summary` | text output | SOLVED for exact target, otherwise current history length followed by MOVES |
| `#status` | status paragraph | Present but not updated |

The initial array is [1,2,3,4,5,6,7,0,8], where zero represents the blank. The active state is a separate copy; the history is an array of prior board snapshots. For each tile, the draw function creates a native button whose text is the number or Blank. It sets aria-label to Tile followed by the number, or Blank, and disables the blank button. Each button closes over its current array index.

A move calculates the current blank index and evaluates Manhattan distance on the three-column grid:

```text
distance = abs(tileIndex % 3 - blankIndex % 3)
         + abs(floor(tileIndex / 3) - floor(blankIndex / 3))
```

Only distance exactly one qualifies. This rejects diagonal movement, distant selections and adjacency errors caused by treating neighboring array positions as adjacent across different grid rows. The previous board is copied into history before swapping the chosen index and blank index. Draw then recreates all tile buttons and computes the summary by comparing the board's exact comma-separated representation with 1,2,3,4,5,6,7,8,0.

Undo restores the most recent complete prior snapshot; it does not attempt to infer a reverse move from the current button layout. Reset discards the history as well as restoring the board. The move count is the number of snapshots remaining, so undo decreases it. A solved board shows SOLVED independently of the retained history count.

## Worked move and undo sequence

Try clicking Tile 1 on the fresh board; it is not adjacent to the blank, and the result stays 0 MOVES. Click Tile 7. The bottom row changes from 7 _ 8 to _ 7 8, and the history now contains one move. Try Tile 6. Although its array index is immediately before the blank's current index, the two positions are in opposite columns across a row boundary, so the move is correctly rejected. The bottom row and count remain unchanged.

Choose Undo move and return to the initial board:

```text
1 2 3
4 5 6
7 _ 8
```

The summary is 0 MOVES and undo is disabled again. Now choose Tile 8. The target board is:

```text
1 2 3
4 5 6
7 8 _
```

The summary becomes SOLVED and Undo remains available. Click Tile 6, adjacent above the bottom-right blank. The puzzle moves away from the solved state and displays 2 MOVES, since the original solving move and this later move are both retained in history. Undo the second move and you are solved again; undo once more returns the initial board and zero moves. Reset after any valid sequence returns the same starting arrangement and clears history entirely.

The puzzle intentionally permits leaving the solved board. Do not implement or document a winner lock without a separate design decision. Invalid moves do not report a status error or animate a warning: the unchanged layout and count are the relevant observations.

## Keyboard and presentation

All permitted tile interactions are native buttons that can be reached with Tab and activated by Enter or Space. The blank button is disabled and skipped according to browser behavior. The numbered tile accessible labels identify their values, not a custom grid-navigation or a keyboard roving-focus protocol. There are no application-specific arrow shortcuts.

A successful move recreates the entire tile-button collection. Undo and reset also redraw it. The implementation does not explicitly restore focus to the moved tile's new DOM node, so a keyboard user may need to locate the grid again after a move. This is an actual focus-management limitation, not guaranteed continuous keyboard focus. Invalid moves return before redraw. The summary is visible text without an explicit live region, and the status region is unused.

The CSS defines exactly three grid columns, with square numbered buttons, a paper-like background and visible focus styling. The work and illustration stack at narrow widths; reduced-motion rules disable transitions. The move logic swaps state immediately, not by sliding animation, and the illustration never becomes an interactive crop.

## Limits and review checklist

- Test a distant illegal move, a legal neighbor, rejection across a row boundary, one-move solve, continued legal moves after solve, undo including a solved snapshot and reset.
- Preserve the fixed starting board, tile-label semantics, disabled blank/undo state and count derived from remaining history.
- The existing browser fixture chooses Tile 8 to verify SOLVED, then undoes to 0 MOVES. The additional boundary, post-solved and reset examples are review cases rather than assertions already present in that host test.
- There is no randomizer, undo beyond retained history, redo, score, timer, image-slicing, multiplayer, save/export, external solver or remote state. Reload resets the local puzzle.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/postcard-puzzle/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`postcard-puzzle.css`](postcard-puzzle.css) defines the scene and responsive controls, [`postcard-puzzle.js`](postcard-puzzle.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/postcard-puzzle.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/postcard-puzzle/` and stop the development server when finished. In the published gallery, select Postcard Puzzle and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-postcard-puzzle`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/postcard-puzzle" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-postcard-puzzle/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=postcard-puzzle PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
