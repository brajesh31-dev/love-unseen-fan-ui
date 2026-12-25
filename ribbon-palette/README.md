# Ribbon Palette

Choose and reorder decorative ribbon swatches with an undoable list.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Ribbon Palette paper craft scene](assets/ribbon-palette.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Ordered list and DOM contract](#ordered-list-and-dom-contract)
- [Worked edit and undo sequence](#worked-edit-and-undo-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Ribbon Palette is a local ordered list of decorative ribbon swatches. Choose a color from the native Ribbon select and activate Append ribbon. The preview generates a labeled colored swatch and a separate Move up button for each entry. Every row's position is meaningful: changing the selected color does not rewrite an existing swatch. The choice applies to the next append only. The first item cannot move upward. Undo edit reverses the most recent append or upward exchange, including repeated colors.

The initial selector displays Rose, but the ribbon list is empty and Undo edit is disabled. The strip always reports the number of current entries, not the number of different colors. Selecting Sky without appending does not affect the list. Each append adds one item at the end, including when a matching color is already present. This is a series of decorative swatches, not a unique-color palette generator or textile design renderer.

## Ordered list and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#ribbon` | select | Rose, Sky, Pearl, Indigo |
| `#add` | button | Append selected value to end |
| `#ribbons` | generated rows | One swatch and positional Move up button per entry |
| `#undo` | button | Restore last saved list |
| `#summary` | text strip | Entry count followed by RIBBONS |
| `#status` | status paragraph | Present, not assigned |

The color dictionary maps Rose to #d69ab4, Sky to #a7bfdf, Pearl to #f3e6da and Indigo to #53628f. Each generated span uses the corresponding background and ordinary text for the color name. Rows are in array order; the Move up 2 button refers to the current second row, not to a permanent identifier.

Two closure-local arrays hold the current sequence and undo snapshots. Before any append or enabled move, the edit wrapper pushes a shallow copy of the current array. Because entries are strings, the copy is independent for normal operations. Moving row i upwards exchanges a[i] with a[i−1]. Every draw replaces all rows and recalculates the summary and Undo disabled state. Undo pops the last array from history and uses that array as the current model. The selector is not part of the snapshot: its current choice stays selected.

There is no limit on additions or history length in this sample, so avoid treating it as an unlimited production editor. No row deletion, move-down button, color entry, redo or reset control exists. An earlier append can be undone only by unwinding the newer edits first.

## Worked edit and undo sequence

| Action | Ordered list after action | Count |
| --- | --- | --- |
| Fresh load | empty | 0 |
| Append Rose | Rose | 1 |
| Select Sky; append | Rose, Sky | 2 |
| Move up 2 | Sky, Rose | 2 |
| Select Rose; append | Sky, Rose, Rose | 3 |
| Move up 3 | Sky, Rose, Rose | 3 |
| Undo edit | Sky, Rose, Rose | 3 |
| Undo edit | Sky, Rose | 2 |
| Undo edit | Rose, Sky | 2 |
| Undo edit | Rose | 1 |
| Undo edit | empty | 0 |

The exchange of two adjacent identical colors leaves the visible sequence unchanged but still records an edit because the edit wrapper snapshots before the swap. Thus the first undo after that exchange also looks unchanged. This is an important difference from a history system that suppresses no-op changes. After the final undo, the button is disabled. The selected ribbon remains whatever you last chose; it was not restored to Rose through a separate state operation.

Use the first three rows for a quick order check: Rose then Sky, Move up 2, undo. Verify the newly generated first row text, not just the total, because the count does not distinguish a successful reorder from an ignored click.

## Keyboard and presentation

Native select and buttons permit keyboard activation. The generated Move up controls have positional captions, and the first is disabled. The swatch carries text as well as color. Its text color is fixed by CSS; the code does not dynamically select a contrast-compliant foreground for arbitrary swatches. Test readability per color rather than infer accessibility from the named color.

Generated rows are replaced after each edit and undo. The script does not explicitly restore focus to a moved row or the replacement Move up button; when operating through keyboard, check where browser focus lands and Tab back as needed. The static append, select and undo controls are not replaced. The list is not presented as a custom ARIA reorderable widget, and there are no row-specific drag or arrow-key shortcuts. The plain summary is not a dedicated live region. At narrow widths, row elements can wrap, and the desktop work columns stack at 660px. The shared reduced-motion rule disables transitions; reordering itself is direct rather than animated.

## Limits and review checklist

- Duplicate colors and equal-color exchanges are allowed, and count is list length.
- Check actual order, first-row disabled state, and complete undo exhaustion. No redo, deletion or editing of prior colors exists.
- Array state is per document, in memory; reload clears it. No external calls or service are involved.
- No RGB input, color accessibility guarantee, printable ribbon file, or saved palette exists.
- The existing focused browser fixture appends Rose and Sky, moves the second upward, checks that first text is Sky, then undoes and checks Rose. Equal-color history and exhaustive undo above are additional source-derived review sequences, not claims about existing hosted assertions.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/ribbon-palette/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`ribbon-palette.css`](ribbon-palette.css) defines the scene and responsive controls, [`ribbon-palette.js`](ribbon-palette.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/ribbon-palette.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/ribbon-palette/` and stop the development server when finished. In the published gallery, select Ribbon Palette and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-ribbon-palette`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/ribbon-palette" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-ribbon-palette/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=ribbon-palette PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
