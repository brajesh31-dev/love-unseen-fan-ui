# Constellation Drawing

Connect paper star points into a decorative constellation drawing, with undo and clear.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Constellation Drawing scene](assets/constellation-drawing.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Vector state and DOM contract](#vector-state-and-dom-contract)
- [Worked drawing and undo sequence](#worked-drawing-and-undo-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Constellation Drawing is a paper sky diagram with five fixed star positions and explicit buttons for adding points to a path. The diagram begins with a dark rectangle, five small illuminated points and numerical labels. The user can connect the points by selecting their corresponding native buttons in any order; the resulting path is a preview of their chosen sequence. The scene is entirely decorative, not an astronomical chart or a plotting tool for real stars.

On a fresh page the summary reads `0 POINTS`, all stars are small, there is no path, and Undo point is disabled. Star 1 through Star 5 are created by the script on initialization and remain available even if those points have been visited. Choosing the first point increases its radius but does not draw a line until a second point is added. Choosing more points appends to the path. Undo point removes only the most recently visited point and redraws the resulting path; Clear lines resets the whole sequence.

Because the model is a visit sequence, the point count is not a count of distinct stars. A star can appear repeatedly, and a path may backtrack or contain a zero-length segment if the same point is clicked twice consecutively. This behavior is part of the current source, not a geometry defect enforced by a uniqueness rule.

## Vector state and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#sky` | SVG viewBox 0 0 240 180 | Renders backdrop, optional polyline and five labeled circles |
| `#stars` | button container | Contains five generated native Star buttons |
| `#undo` | button | Pops last path index, disabled when path is empty |
| `#clear` | button | Resets path array to empty |
| `#summary` | text output | Number of recorded visits followed by POINTS |
| `#status` | status paragraph | Present but not used by script |

The internal data is a fixed coordinate array and a separate append-only visit sequence with undo and clear operations. Coordinates in source order are:

| Button | SVG point |
| --- | --- |
| Star 1 | 20,70 |
| Star 2 | 65,30 |
| Star 3 | 110,110 |
| Star 4 | 155,40 |
| Star 5 | 208,100 |

Each redraw replaces all children of the SVG. It inserts a 240 by 180 dark #283654 rectangle, conditionally inserts a polyline when the sequence has at least two entries, then appends circles and labels for all five star positions. The polyline connects coordinates in insertion order, with stroke #ecb5ce, stroke width3 and fill none. The circles have fill #ffe4a5. The active radius is7 whenever the point index occurs anywhere in the path array; otherwise it is4. The numerical label is drawn just to the right and above each point.

The buttons are created once outside the draw function. They append the corresponding index to the model and call draw. Unlike the SVG descendants, these buttons do not get replaced during ordinary path updates. The points themselves are decorative SVG circles, not focusable drag targets or pointer event hotspots; there is no freehand drawing mode, place-new-star command, or coordinate input.

## Worked drawing and undo sequence

Start with the empty diagram and select Star 2. Expect `1 POINTS`, a larger Star 2 circle and no polyline. Select Star 4. The summary reads `2 POINTS`; a segment connects coordinates 65,30 and 155,40. The current vector points attribute is:

```text
65,30 155,40
```

Select Star 2 again. The count becomes three and the polyline points are now 65,30 155,40 65,30. It backtracks along the existing segment. Star 2 remains selected by radius and is not duplicated as a visible coordinate. Choose Undo point once: the third visit is removed, the two-point path returns, and Star 2 remains large because it still appears at the start. Undo again removes Star 4. The diagram displays one selected circle, no polyline and `1 POINTS`. Undo once more restores the empty state and disables its button.

Try a different order such as Star 5, Star 1 and Star 3. Confirm that the polyline follows the order selected rather than numerical order or geometric nearest-neighbor order. Choose Clear lines to remove all visits; the backdrop, circles and numerical labels remain. Clear on the empty state is harmless, and no external drawing is altered. The existing summary uses POINTS even at one visit. Reload recreates the initial local model.

## Keyboard and presentation

The generated native Star buttons are keyboard-operable. Navigate by Tab, activate with Enter or Space, and use the separately labeled Undo point and Clear lines controls. Selecting a star does not replace the focused button, because only SVG descendants are rebuilt. The code does not assign per-star aria-pressed states, implement directional key navigation inside the drawing, or explicitly move focus when Undo becomes disabled. Test actual keyboard navigation rather than infer a custom graphic interaction.

The SVG has a static accessible label Decorative connected stars. Numbered button labels and the textual point count provide useful alternatives to color alone, but the label is not dynamically updated with the path sequence and the summary is not marked as a live region. The status paragraph is unused. The path geometry is not exposed as a text list of all visits to assistive technology. These are known interface boundaries, not guarantees of a fully accessible drawing tool.

The common stylesheet scales SVG content to available width, provides visible focus styles and stacks the work area at widths up to 660 pixels. Reduced motion disables transitions and animation rules; the drawn path itself updates immediately without requiring animation playback.

## Limits and review checklist

- Verify initial empty path, fixed five circles and labels, one selected point without a line, actual polyline coordinate order, repeat visits, undo of a repeated point, clear, and disabled empty undo.
- Check actual SVG geometry as well as the count. The implementation permits repeated visits, backtracking and degenerate segments; preserve that model unless intentionally changing the interaction.
- The existing browser fixture selects Star 2 then Star 4, verifies the exact polyline coordinates and undoes to 1 POINTS. Other worked cases are additional source-specific review scenarios, not claims of existing automated browser coverage.
- This chapter has no zoom, coordinate editing, dragging, save/export, astronomical data, path interpolation, polyline input API or persisted records. Use only fictional decorative patterns.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/constellation-drawing/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`constellation-drawing.css`](constellation-drawing.css) defines the scene and responsive controls, [`constellation-drawing.js`](constellation-drawing.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/constellation-drawing.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/constellation-drawing/` and stop the development server when finished. In the published gallery, select Constellation Drawing and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-constellation-drawing`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/constellation-drawing" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-constellation-drawing/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=constellation-drawing PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
