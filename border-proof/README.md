# Border Proof

Preview decorative print borders with varying thickness, style and ink color.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Border Proof paper craft scene](assets/border-proof.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Style model and DOM contract](#style-model-and-dom-contract)
- [Worked border comparison](#worked-border-comparison)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Border Proof previews a decorative CSS border around a fixed sample stationery card. The preview text is A little note and Sample pearl stationery. Its content is not editable. Choose a native Border width slider, a Style select or a browser-native Ink color picker to see the border redraw as those inputs change. Initially the width is 4, style is solid, ink is #a44f76, and the summary is `4 PX · SOLID`.

The preview illustrates ordinary browser CSS border behavior, not a physical print proof. A wide double border can communicate layered edges without adding an imitation SVG stroke; the browser interprets the actual CSS double style. The summary shows width and style only, so when comparing ink changes, inspect the border color itself and the input's current value, not the unchanged summary alone.

## Style model and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#width` | range 1–12, default 4, step 1 | Requested CSS pixel border width |
| `#style` | select | solid, dashed, double |
| `#color` | native color input | Default #a44f76 |
| `#proof` | paper div | Inline border shorthand on all sides |
| `#summary` | text strip | Width PX · uppercase style |
| `#status` | status paragraph | Present, not assigned |

The script reads each input value as a string. It assigns the exact shorthand width+'px '+style+' '+color to proof.style.border, then constructs the summary width+' PX · '+style.toUpperCase(). All three inputs are bound to oninput; the draw runs once on page load. The inline shorthand overrides the existing stylesheet rules for the sample paper border, but keeps its base padding, background, text, margin and shadow. CSS box-sizing is border-box. Larger borders affect usable space for the sample content, and browser painting determines how the double lines and gaps are drawn.

This shorthand sets all four edges uniformly. There is no control for individual sides, radius, line cap, sizing of paper, or shadow. Browser CSSOM may serialize the shorthand color as rgb rather than the original hexadecimal string. A reliable inspection of the result should compare semantic properties such as borderTopWidth, borderTopStyle and normalized borderTopColor, not require exact preservation of the shorthand's authored string.

## Worked border comparison

| Width | Style | Ink | Assigned shorthand | Summary |
| --- | --- | --- | --- | --- |
| 4 | solid | #a44f76 | 4px solid #a44f76 | 4 PX · SOLID |
| 8 | double | #a44f76 | 8px double #a44f76 | 8 PX · DOUBLE |
| 1 | dashed | #465d93 | 1px dashed #465d93 | 1 PX · DASHED |
| 12 | solid | #000000 | 12px solid #000000 | 12 PX · SOLID |

Start by increasing width to 8 and choosing double. Verify the summary and the actual style of the preview's border. Then change ink to #465d93 with the same width and style. The summary remains 8 PX · DOUBLE, while the blue ink is applied on each side. This is expected because the color was never included in the textual summary. Set width 1 and style dashed for the third row. Try the upper width boundary with solid and a black ink value.

Return to original settings via the three controls, or reload the page for native defaults. No standalone Reset button exists. The standard border styles are browser-native; at very small double widths, rendering can look nearly solid because the engine must fit the lines and gap into the available thickness. The selector still reports double. Do not promise a particular physical stripe count from the preview.

## Keyboard and presentation

Tab to the labeled range, select and color input. Supported keyboard operations depend on native browser controls, especially the color dialog. The script does not provide a custom color picker or palette navigation. The static controls and proof element remain throughout redraw; no focus replacement is needed. The summary is ordinary text, and the status paragraph is unused. To make the proof comparison useful without relying on visual color perception, check the native ink value plus the border width and style readout.

At narrow widths the work columns stack at 660px, but the control panel remains part of the same standalone document. The paper box uses wrapping text and border-box; narrow cards may wrap differently as border width changes. That is valid layout behavior, not an error. The component uses direct style replacement, not a CSS keyframe border animation. The shared reduced-motion rule removes potential transitions and animations. The visible sample does not certify text or border contrast, printer color profiles or ink economy.

## Limits and review checklist

- Three choices, one width range and native ink only; no copy/export feature, no custom CSS injection interface, no print-size or DPI calibration.
- Summary omits ink and the preview content is fixed; compare actual semantic CSS properties for color checks.
- Keep the input event bindings and one initial draw intact when revising the proof.
- The existing focused browser case sets width 8, selects double, asserts summary and style. Changes of ink, boundary widths and browser serialization are additional source-derived review checks.
- No guarantee of equivalent color or line rendering on different monitors, browsers or printers. No persistence or network.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/border-proof/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`border-proof.css`](border-proof.css) defines the scene and responsive controls, [`border-proof.js`](border-proof.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/border-proof.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/border-proof/` and stop the development server when finished. In the published gallery, select Border Proof and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-border-proof`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/border-proof" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-border-proof/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=border-proof PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
