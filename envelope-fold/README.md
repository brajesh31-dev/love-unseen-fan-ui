# Envelope Fold

Preview a decorative folded-paper avatar, varying flap height and paper proportions.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Envelope Fold paper craft scene](assets/envelope-fold.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Geometry model and DOM contract](#geometry-model-and-dom-contract)
- [Worked coordinate sequence](#worked-coordinate-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Envelope Fold is a decorative two-dimensional paper diagram. The image above is contextual illustration; the actual preview is the two SVG shapes in the live panel. Two labeled native range inputs independently vary flap height and paper width. On initial load the width is 180, flap height is 60 and the summary reads `180 × 100 · FLAP 60`. The rectangle is always 100 units high. Both controls update on input; there is no separate Apply button, crease animation, or final manufacturing cut.

The practical use of this sample is to explore the silhouette of a fictional envelope on a small illustrated desk. A wider width expands the paper symmetrically outward from its center, while a taller flap extends the triangle downward from the unchanged top edge. The underlying illustration does not change, and the preview is not a physically accurate folding sequence.

## Geometry model and DOM contract

| Selector | Native element or output | Meaning |
| --- | --- | --- |
| `#height` | range, 20–90, default 60, step 1 | Flap vertical depth |
| `#width` | range, 100–220, default 180, step 1 | Paper horizontal width |
| `#paper` | SVG, viewBox 0 0 260 200 | Rectangle and triangular overlay |
| `#summary` | text strip | Width × 100 · FLAP height |
| `#status` | status paragraph | Present, not assigned by script |

The script reads both range values as numbers. Define w as width, h as flap height, and x as (260 − w)/2. The rectangle begins at (x,65), has width w and height 100, fill #eee0ea and stroke #846995. The triangular path starts at (x,65), continues to (130,65+h), returns to (x+w,65), and closes. Its fill is #dfbad1 and its stroke is the same ink color. Both nodes are replaced on every draw, never incrementally appended. Their ordering puts the triangle over the base.

This establishes centered horizontal symmetry: the left margin equals the right margin and the midpoint remains 130. At all supported inputs the flap point lies between y=85 and y=155, above the rectangle bottom at y=165. The x-coordinate of the left edge ranges from 80 at width 100 to 20 at width 220. These values are SVG user units, not an asserted millimeter or CSS-pixel measurement. The root scales the preview according to available screen width.

## Worked coordinate sequence

| Width | Flap height | Rectangle x | Flap path | Summary |
| --- | --- | --- | --- | --- |
| 180 | 60 | 40 | M40 65 L130 125 L220 65 Z | 180 × 100 · FLAP 60 |
| 200 | 80 | 30 | M30 65 L130 145 L230 65 Z | 200 × 100 · FLAP 80 |
| 100 | 20 | 80 | M80 65 L130 85 L180 65 Z | 100 × 100 · FLAP 20 |
| 220 | 90 | 20 | M20 65 L130 155 L240 65 Z | 220 × 100 · FLAP 90 |

Start by setting Flap height 80 while width remains 180. The rectangle is unchanged, and only the path point moves from 125 to 145. Next increase Paper width to 200: the rectangle now begins at 30, the flap apex remains at (130,145), and the right edge becomes 230. The strip reports the second example exactly. The independent settings are recoverable by moving one range without touching the other.

To compare the extremes, choose minimum width and height, then maximum width and height. The preview always has exactly two shapes. Moving a slider repeatedly must not accumulate hidden extra triangles. Restore values 180 and 60 to reproduce the first row; reloading also restores the native defaults.

## Keyboard and presentation

Tab through Flap height and Paper width. Use the native range arrow keys to explore supported increments, and check the printed values against the actual native values rather than counting keystrokes across browsers. The two inputs remain mounted while SVG output is replaced, so a slider does not need its focus restored during a draw. The SVG has an explicit decorative preview label; it is not itself an editor or drag target. The changing summary is plain text, not a dedicated live announcement, and the status paragraph remains empty.

The main spread and work area each become one column at 660 pixels or narrower. The SVG is styled to fill the available width with auto height and maximum height 360px. The component is not scaled using its range values in CSS pixels. Use the visual strip as a second independent check for narrow windows, while allowing the browser to lay out the text. The common reduced-motion rule removes transitions and animations; this geometry already changes directly rather than through interpolating flap positions.

## Limits and review checklist

- No selection changes the fixed paper height, palette, central axis, or SVG viewBox.
- No crease simulation, print/export action, custom sizing API, persistence, or animation timeline is implemented.
- Normal bounds come from native ranges; external DOM mutation is not a supported arbitrary geometry interface.
- Check actual SVG child count and path, not only the summary, before accepting a geometry change.
- The existing focused browser case sets flap 80 and width 200 and asserts the summary. The remaining coordinates and boundaries in this guide are manual/source-model checks; they are not extra claims about existing browser assertions.
- Preserve the independent controls, the two-node redraw, numeric literal output and the distinction between visual units and physical dimensions when modifying the sample.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/envelope-fold/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`envelope-fold.css`](envelope-fold.css) defines the scene and responsive controls, [`envelope-fold.js`](envelope-fold.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/envelope-fold.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/envelope-fold/` and stop the development server when finished. In the published gallery, select Envelope Fold and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-envelope-fold`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/envelope-fold" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-envelope-fold/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=envelope-fold PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
