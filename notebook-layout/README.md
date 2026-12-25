# Notebook Layout

Adjust journal column width and sample type line spacing with live page preview.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Notebook Layout campus scene](assets/notebook-layout.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Style model and DOM contract](#style-model-and-dom-contract)
- [Worked width and spacing previews](#worked-width-and-spacing-previews)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Notebook Layout is a miniature typographic paper preview with two independent native range controls. The sample consists of two static paragraphs in a paper panel. A column-width slider controls the preview's width as a percentage of its containing layout, while a line-height slider controls the unitless CSS line height for the preview. The strip shows both selected values together.

A fresh document starts at width80 and line-height slider16. The script applies width80% and lineHeight1.6 to the preview, and the strip reads `80% · 1.6 LINE`. Changing width alters the width of the local paper div, not the overall gallery layout or browser viewport. Changing spacing alters the line-height property rather than inserting whitespace characters or margins into the source paragraphs. The controls are live and do not require a save action.

This is a typography and responsive layout demonstration, not a general notebook editor. The sample text is fixed in the existing HTML. There is no editable document, note synchronization, real diary, external font service, export button or uploaded book template. It is useful for comparing how a short block of written text wraps within a narrower or wider paper sample.

## Style model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#width` | range input | Min40, max100, default80, native default step1 |
| `#spacing` | range input | Min12, max24, default16, native step1 |
| `#page` | paper preview div | Inline width percentage and unitless line-height |
| `#summary` | text strip | Percentage and line-height to one decimal |
| `#status` | status paragraph | Present but unused |

The live data is the two native input values. The draw function reads width as the string from the width range, and converts spacing to a number divided by10. It assigns style.width to the width followed by the percent sign, assigns style.lineHeight to that numeric line-height scale and writes a summary using one decimal place. For example, spacing20 means a CSS line height of2.0 rather than twenty pixels or a twenty-percent increase. Spacing12 means1.2 and24 means2.4.

The width represents a percentage of the paper element's containing block, subject to layout and the existing stylesheet. It is not a percentage of the entire screen or a physical page size. Because box-sizing is set to border-box in the shared CSS, the selected width includes the preview's padding and border in its box dimensions. The actual text line length can vary with parent width, font metrics, padding and viewport. The implementation does not display a count of characters per line or measure reading speed.

Each input attaches the same input handler; it updates properties on the existing preview div rather than creating new paragraph nodes. The existing text content is always unchanged. The native ranges define the supported values; there is no public setter for arbitrary CSS strings, font-family options, content formatting or pixel-perfect typography calculations.

## Worked width and spacing previews

The following pairs illustrate the literal result of changing the native sliders:

| Width slider | Spacing slider | Preview width / line-height | Expected summary |
| --- | --- | --- | --- |
| 80 | 16 | 80% / 1.6 | 80% · 1.6 LINE |
| 60 | 20 | 60% / 2 | 60% · 2.0 LINE |
| 40 | 12 | 40% / 1.2 | 40% · 1.2 LINE |
| 100 | 24 | 100% / 2.4 | 100% · 2.4 LINE |
| 100 | 12 | 100% / 1.2 | 100% · 1.2 LINE |

Begin with the default. Reduce width from80 to60 while leaving the spacing slider at16. The summary becomes 60% · 1.6 LINE and the sample wraps according to its narrower box. Change spacing to20: the width remains60%, the line-height increases to2.0 and the text remains the same. Moving width to100 while preserving spacing20 produces the wider paper block at that same unitless line height.

Try the minimum width40 with spacing24: the box becomes relatively narrow, with greater vertical space between lines. Try maximum width100 with minimum spacing12 to inspect the contrasting composition. Exact visual line breaks vary with the enclosing layout, so do not hard-code a pixel measurement or promise an identical line count on every viewport. The summary represents the requested style values. A browser may serialize numeric lineHeight2 as the string 2 even though the formatted summary uses 2.0.

Return width to80 and spacing to16 to recreate the default, or reload. There is no Reset button, save dialog or export file. The component does not expose a copy button or generated CSS block, although the style values can be read from the visible summary and reused manually.

## Keyboard and presentation

Use Tab to reach the two labeled ranges and adjust them via native keyboard controls, such as arrows or browser-supported endpoint navigation. The script does not add application-specific keyboard commands or move focus after adjusting a slider. Because the preview node and controls remain stable while styles change, the code does not need to recreate a focused control during ordinary updates.

The strip makes the requested values visible as text, so users are not forced to infer the changes from visual line wrapping. The range labels describe column width and line height. The preview's paragraph text and summary are not explicit live regions, and the status paragraph is unused. Screen-reader announcement and readability at extreme widths still require actual evaluation rather than a claim that the code guarantees access.

The surrounding stylesheet stacks the scene and work region at widths up to660 pixels, provides visible focus and reduced-motion rules. The local preview width is relative to that panel in both desktop and stacked layouts. Do not interpret the simulated width and spacing adjustments as changes to an entire page's accessibility settings.

## Limits and review checklist

- Verify default values, independent width and line-height changes, both width endpoints, both spacing endpoints, decimal summary formatting and actual assigned CSS styles.
- Inspect text wrapping and readability at narrow viewport and extreme widths, rather than treating any particular percentage as universally readable.
- The existing browser fixture sets width60 and spacing20, asserts 60% · 2.0 LINE and actual inline width60%. Other style values, line-height assignments and combinations are additional source-specific review cases.
- No actual document authoring, file upload/export, rich typography controls, font selection, line-length measurement, saved preference, external services or account state exist. Use only the provided fictional sample.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/notebook-layout/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`notebook-layout.css`](notebook-layout.css) defines the scene and responsive controls, [`notebook-layout.js`](notebook-layout.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/notebook-layout.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/notebook-layout/` and stop the development server when finished. In the published gallery, select Notebook Layout and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-notebook-layout`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/notebook-layout" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-notebook-layout/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=notebook-layout PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
