# Texture Caption

Arrange accessible text descriptions for a fictional textured scrapbook; choose a tactile motif and preview both text and pattern.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Texture Caption scrapbook scene](assets/texture-caption.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Pattern, caption and DOM contract](#pattern-caption-and-dom-contract)
- [Worked accessible caption example](#worked-accessible-caption-example)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Texture Caption lets a fictional scrapbook designer pair a decorative paper pattern with readable descriptive text. The interaction is a motif select and a description input; the preview shows an ornamental rectangle, a paper caption and a character summary. A motif is not an imported textile, generated tactile output or physical accessibility aid. The example demonstrates the connection between a visual style, its short accessible name and a separate user-defined written caption.

Initially the motif is Dots and the description is A soft pearl postcard. The rectangle displays the dots pattern; its accessible image label is Dots decorative motif. The visible caption is Dots · A soft pearl postcard and the count is `21 CHARACTERS`. Choosing a different motif immediately changes the CSS pattern, accessible label and visible caption prefix. Editing the description changes the visible descriptive portion and count, without changing the motif. Unlike a form with explicit save/finalize buttons, values are live.

The fixed choices are Dots, Ridges and Waves. They are stylistic labels rather than claims about the sensations an individual experiences or definitions of officially recognized tactile symbols. A person can use the description field to practice conveying decorative character with text, but should review any real accessibility content with actual users rather than infer that all requirements are satisfied by this small demonstration.

## Pattern, caption and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#motif` | select | Dots, Ridges, Waves |
| `#desc` | text input | A soft pearl postcard; native maximum length 100 |
| `#texture` | div with role img | data-motif changes CSS, aria-label names selected decorative motif |
| `#caption` | text paragraph | Motif, middle dot, raw description |
| `#summary` | strip text | Description string length followed by CHARACTERS |
| `#status` | status paragraph | Present but not updated |

The live model is the two input values. A single input handler reads the motif and description, changes the texture's dataset motif property, sets its accessible label to the motif followed by decorative motif, and writes the visible caption and length via textContent. The description is displayed outside the image label. In other words, the image's accessible name does not contain the free-text description, even though the visual caption does. The implementation does not currently associate the caption through aria-describedby, so do not claim that the image is programmatically described by the full caption.

The CSS rectangle is 130 pixels tall with a border and base pale background. The three rules are deliberately different:

| Motif | Existing CSS background |
| --- | --- |
| Dots | Radial dots with a 20 by 20 pixel background repeat |
| Ridges | Repeating linear gradient at 90 degrees, 0–3 pixel colored stripe and transparent spacing to 15 pixels |
| Waves | Repeating radial gradient using ellipses at the top, colored 0–3 pixels, transparent 4–18 pixels |

The CSS pattern changes via its data attribute; no bitmap is regenerated or downloaded. The existing illustration above the work area remains independent of the texture pattern. The code uses JavaScript string length, counting UTF-16 code units rather than human-readable grapheme clusters. It does not trim whitespace from the description. The native maxlength constrains the ordinary input, but there is no independent server-side length enforcement, parser, sensory-language checker or automatic alternative-text generator.

## Worked accessible caption example

Start from Dots/A soft pearl postcard. Set Motif to Waves and leave the description untouched. The image label changes to Waves decorative motif and the visible caption prefix changes to Waves, while the length remains 21. Enter Wave card as description. Expect the caption Waves · Wave card and `9 CHARACTERS`, with the waves pattern retained. Switch to Ridges without editing the description; the text suffix stays Wave card, the name becomes Ridges decorative motif and the pattern uses the stripe rule.

Enter the literal fictional string <tag>. The caption is Ridges · <tag> and the count is five code units, not a markup element rendered inside the paper. Clear the description. The visible caption still contains the motif and separator (Ridges · followed by a space), the character summary becomes zero, and the decorative image label still says Ridges decorative motif. Empty description is permitted: it isn't accepted as a complete real-world accessibility description, and the example has no validator or warning for that situation.

For a more meaningful caption, describe the imagined scrapbook page using the vocabulary a reader needs, such as parallel fine ridges in a pearl sheet. Consider whether the caption actually adds information beyond the motif name instead of repeating it. This is an example writing exercise, not an instruction that all decorative images require the same alternative text.

## Keyboard and presentation

Tab to the native motif select and the description field; use the normal operating-system/select keyboard controls. The preview rectangle is a semantic image role, not an interactive button or drawing surface. Its accessible name updates when the motif changes; the separate caption text and count are not explicitly live regions. The status paragraph is unused. Text is not automatically spoken by an application voice and there is no haptic output. An assistive technology review should check both access to the name and reading of the separate caption, including the blank-description case.

The visible caption and image label supply text alternatives to relying exclusively on the pattern's color. The shared stylesheet includes visible focus, a single-column layout at narrow widths and reduced-motion rules; these pattern changes themselves are CSS background changes without required transition. The existing source does not measure contrast against all possible assistive settings, perform tactile simulation or guarantee WCAG conformance.

## Limits and review checklist

- Verify each motif data attribute, image role name and visual gradient; do not replace the visible texture with mere text while leaving the label unchanged.
- Verify description/count changes independently of motif, literal angle brackets and empty string. The visible caption suffix is user text, not part of the image's accessible name.
- The browser fixture selects Waves, enters Wave card, checks the image aria-label and visible caption. Pattern rule verification, counts and blank cases are additional review scenarios, not all covered by that existing fixture.
- Only preset design motifs and custom short description text are supported. There is no import, upload, image recognition, export, storage, vibration or external description service.
- Use fictional examples and avoid private data. Reload starts with the original preset values.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/texture-caption/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`texture-caption.css`](texture-caption.css) defines the scene and responsive controls, [`texture-caption.js`](texture-caption.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/texture-caption.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/texture-caption/` and stop the development server when finished. In the published gallery, select Texture Caption and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-texture-caption`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/texture-caption" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-texture-caption/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=texture-caption PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
