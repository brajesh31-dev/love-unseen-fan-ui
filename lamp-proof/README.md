# Lamp Proof

Adjust illustrated paper preview brightness and compare the resulting text contrast ratio.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Lamp Proof scene](assets/lamp-proof.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Contrast model and DOM contract](#contrast-model-and-dom-contract)
- [Worked grayscale examples](#worked-grayscale-examples)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Lamp Proof is a local screen sample for comparing two solid grayscale values. The visible paper area contains the text Night letters and Large sample type. A slider controls the grayscale background's lightness; a separate select chooses black, gray or white foreground ink. A large numeric output reports the mathematical contrast ratio between those selected values. The strip compares the ratio against a fixed 4.5 threshold.

The default lightness240 and black ink0 create a light sheet and dark text. The observed ratio is `18.43:1`, and the summary reads `4.5:1 OR ABOVE`. Setting the paper to white255 while retaining black produces the maximum grayscale contrast ratio of `21.00:1`. Keeping white paper and selecting white ink makes text match the background, so the ratio falls to `1.00:1` with `BELOW 4.5:1`.

The controls affect only the sample sheet, not the surrounding gallery or the existing illustrative image. The slider adjusts the RGB channel value of a solid background: it is not an optical lamp setting, monitor calibration, image filter or simulation of physical ink and paper. The numeric calculation is not a complete website accessibility conformance evaluation.

## Contrast model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#light` | range input | 0–255, default240, native step1 |
| `#ink` | select | Black0, Gray80, White255 |
| `#sheet` | paper sample div | Inline equal-channel RGB background and foreground |
| `#ratio` | text result | Computed ratio to two decimal places, colon 1 |
| `#summary` | strip | Raw ratio compared with 4.5 |
| `#status` | status paragraph | Present, not updated |

The script reads the selected values as numbers. It uses the same conversion function for grayscale foreground and background: divide the channel value by255 to get normalized channel x, then use a piecewise linearization.

```text
linear(x) = x / 12.92                         if x <= 0.04045
linear(x) = ((x + 0.055) / 1.055) ** 2.4      otherwise
ratio = (max(linear(paper), linear(ink)) + 0.05)
      / (min(linear(paper), linear(ink)) + 0.05)
```

Because red, green and blue all use the same grayscale channel, the linearized grayscale channel is the luminance used in the ratio. The larger luminance is always the numerator, regardless of whether the chosen paper is lighter or darker than the ink. Identical values yield ratio1. Values0 and255 yield ratio21. The current script does not accept independent red, green and blue channels, transparency, gradients, backgrounds behind images or external color-profile inputs.

After calculating the value, draw sets the preview background to rgb(paper,paper,paper) and text color to rgb(ink,ink,ink). The ratio uses toFixed(2) for display. The threshold check uses the underlying unrounded ratio, so the strip is based on the calculation rather than comparing a rounded displayed string. This distinction matters close to the threshold. A single handler updates on native input events from either control; the sample can go deliberately below the threshold to illustrate the effect.

## Worked grayscale examples

| Paper | Ink | Expected result |
| --- | --- | --- |
| 240 | Black0 | 18.43:1, 4.5:1 OR ABOVE |
| 255 | Black0 | 21.00:1, 4.5:1 OR ABOVE |
| 255 | White255 | 1.00:1, BELOW 4.5:1 |
| 0 | White255 | 21.00:1, 4.5:1 OR ABOVE |
| 0 | Black0 | 1.00:1, BELOW 4.5:1 |
| 116 | Black0 | 4.49:1, BELOW 4.5:1 |
| 117 | Black0 | 4.56:1, 4.5:1 OR ABOVE |

Start with the default and move the slider to255. Verify the white paper background, dark text and 21.00 result. Select White ink; the two selected colors match, and the text within the sample becomes difficult or impossible to distinguish visually, while the separate result remains readable. Move paper to0 with white ink: the contrast is 21.00 again, illustrating the direction-independent calculation. Switch ink back to Black: two black values yield 1.00.

To explore the threshold, retain black ink and move lightness to116, then117. The numerical ratios and summary cross the chosen threshold between those two adjacent control values. Switch ink to Gray80 at lightness117 and observe the threshold drops below 4.5 again. Changing ink does not move the paper slider. Reset by choosing original lightness240 and Black, or reload. There is no dedicated reset control.

For a real project, inspect the actual text size, background composition, semantic structure, focus indicators and contextual presentation before interpreting any contrast number. This sample demonstrates the ratio of two solid grayscale colors only; it does not evaluate all content in the screenshot or validate a printed page.

## Keyboard and presentation

The labeled native range and select provide keyboard navigation. Use normal range arrow keys and endpoint controls supported by the browser, and select an ink shade with native keyboard interaction. The script does not replace the focused controls or implement additional keyboard shortcuts. The separate text ratio and threshold summary mean the result is not communicated solely through color, even when the paper sample becomes intentionally unreadable.

The ratio and summary are ordinary text, not explicitly live regions, and the status paragraph is unused. Do not assume that a screen reader automatically announces each slider result; test this separately. The stylesheet supplies a stacked work layout at narrow widths, visible focus outlines and reduced-motion support. The grayscale calculation does not depend on animation, and changes are immediate.

## Limits and review checklist

- Verify equal colors, extreme black/white pairs in both directions, threshold boundary116–117 for black ink, independent ink selection and matching inline RGB colors.
- Check the distinction between the rounded ratio string and the raw threshold comparison. Preserve mathematical direction symmetry and monotonicity for black ink.
- The existing browser fixture sets paper255 with default black ink and asserts21.00:1, then selects white ink and asserts1.00:1. The other worked values, styles and threshold examples are additional review scenarios, not claimed hosted assertions.
- The component uses fixed grayscale inputs and one threshold; it does not audit arbitrary color pairs, alpha blending, physical lighting, visual acuity, real printed materials or whole-site accessibility. No external service, export or persisted data is involved.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/lamp-proof/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`lamp-proof.css`](lamp-proof.css) defines the scene and responsive controls, [`lamp-proof.js`](lamp-proof.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/lamp-proof.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/lamp-proof/` and stop the development server when finished. In the published gallery, select Lamp Proof and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-lamp-proof`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/lamp-proof" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-lamp-proof/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=lamp-proof PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
