# Twilight Gradient

Mix paper-print gradient endpoint colors and angle; preview live and copy the CSS value as text.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Twilight Gradient scene](assets/twilight-gradient.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Live CSS model and DOM contract](#live-css-model-and-dom-contract)
- [Worked color and angle examples](#worked-color-and-angle-examples)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Twilight Gradient demonstrates a two-color linear CSS gradient as a small decorative paper-print sample. It uses native color inputs to pick the two endpoints and a native range for the orientation. The work panel displays a 160-pixel-high swatch and a plain-text CSS expression reflecting the current inputs. It is not a photo editor, color-palette generator, animation engine or external design application.

The fresh page starts with First shade #253453, Second shade #eab0c4 and Angle90. The visible expression is `linear-gradient(90deg, #253453, #eab0c4)`. The color controls are separate, and changing one modifies only that endpoint. The angle determines orientation, not the number of colors, transparency, stop positions or their interpolation method. The script assigns the assembled expression directly to the swatch background property and renders the same expression visibly as text.

The original chapter description includes copying the CSS value as text. In the current interface the expression is a normal paragraph which can be selected and copied using the browser's normal text-selection and clipboard commands. There is no Copy button, clipboard API call or copy-success notification. Do not confuse the shared, unused download helper declaration with actual functionality.

## Live CSS model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#a` | color input | #253453, first endpoint |
| `#b` | color input | #eab0c4, second endpoint |
| `#angle` | range input | Min0, max360, default90, native default step1 |
| `#gradient` | paper preview div | 160px inline height; assigned gradient background |
| `#css` | paper paragraph | Same generated CSS value as literal text |
| `#summary` | strip span | Present, not updated by this implementation |
| `#status` | status paragraph | Present, not updated by this implementation |

A single handler attaches to the input event of all three controls. It reads the live native values, forms the string below, assigns it to style.background and puts it into #css via textContent.

```text
linear-gradient(angle-deg, first-color, second-color)
```

Here angle-deg represents the range value immediately followed by deg, not a literal CSS custom property. The native color pickers normally supply standardized hex colors; they do not accept an arbitrary CSS gradient string. The range's ordinary control bounds constrain the angle, but there is no separately exported programmatic validation or editor API for arbitrary values. A browser can serialize assigned CSS properties differently, such as color normalization to rgb values. Use the literal paragraph when copying the produced expression; when verifying visual style, compare valid equivalent CSS rather than assuming identical serialization formatting.

The order of endpoints in the expression remains First shade, Second shade. There is no automatically swapped endpoint when rotating, no center marker and no clickable path in the swatch. The initial colors are part of the source HTML and reload restores them. No additional JavaScript state is stored outside the native control values.

## Worked color and angle examples

Begin with the default dark navy and rose swatch, angle90. Move the range to180, and observe `linear-gradient(180deg, #253453, #eab0c4)`. Set First shade to #112233 while leaving the second at its default. The text becomes:

```css
linear-gradient(180deg, #112233, #eab0c4)
```

The visual swatch uses that expression. Choose the same #112233 value for Second shade. The expression still contains two endpoint colors, but the preview is effectively uniform. Moving the angle does not create a contrast between identical endpoints. Move the range to0 and then360: the literal expressions retain their chosen numeric degrees, even though a full rotation has the same visual orientation as zero. If both colors are the same, a rotation may be visually indistinguishable even at other angles; the text still records the change.

To reuse an example value, select the displayed expression with normal text selection and copy it to your own local stylesheet. For example, a decorative class could use:

```css
.twilight-sample {
  background: linear-gradient(180deg, #112233, #eab0c4);
}
```

This is a usage example, not a class exported by the existing component. Make sure any text placed on top of a gradient has sufficient contrast across the whole relevant area, and independently test the background under the actual page's layout and colors. The swatch itself is decorative and does not compute a text-contrast score.

## Keyboard and presentation

The color and angle controls have explicit visible labels. Use normal keyboard navigation to reach the inputs, then the browser's own color-picker and range interactions. Exact color-picker keyboard operation and visual appearance can differ by browser and operating system. The script does not implement custom shortcuts, keyboard copy commands or focus management. The swatch and output paragraph remain in the same DOM nodes while styles and text update.

The CSS value is visible text rather than a color-only indication. The #css paragraph is not explicitly a live region, and the separate #summary and #status remain unused. Do not claim that assistive technology announces every gradient change automatically. The common stylesheet provides readable paper borders, text wrapping, focus outlines, a one-column layout at narrow widths and reduced-motion rules. Gradient changes happen immediately rather than through automatic motion or timed interpolation.

## Limits and review checklist

- Verify both endpoints independently, angle changes at 0/90/180/360, equal colors, assigned background and exact displayed expression. Text alone does not prove the swatch changed, while visual comparison alone can miss equal-color angle changes.
- The hosted browser case currently changes angle to180 and checks the text, changes the first color to #112233 and checks the text. Other equal-endpoint, second-color and computed-style checks are useful additional examples, not assertions already present in that hosted case.
- The component does not expose multiple stops, blend modes, transparency, image upload, saved palettes, clipboard button, export file, account or remote generation. Manual copying is the supported way to reuse the displayed value.
- Use original, decorative synthetic colors. Do not claim this provides an accessibility or printing compliance audit; the native CSS preview is only one screen sample.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/twilight-gradient/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`twilight-gradient.css`](twilight-gradient.css) defines the scene and responsive controls, [`twilight-gradient.js`](twilight-gradient.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/twilight-gradient.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/twilight-gradient/` and stop the development server when finished. In the published gallery, select Twilight Gradient and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-twilight-gradient`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/twilight-gradient" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-twilight-gradient/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=twilight-gradient PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
