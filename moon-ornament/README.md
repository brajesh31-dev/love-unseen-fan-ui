# Moon Ornament

Change fictional paper moon phase and orientation in a decorative diagram; not astronomical predictions.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Moon Ornament scene for the decorative sky chapter](assets/moon-ornament.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Vector state and DOM contract](#vector-state-and-dom-contract)
- [Worked shape and rotation sequence](#worked-shape-and-rotation-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Moon Ornament turns a local paper moon metaphor into a working SVG diagram. A phase select controls whether the disk is full, crescent or half. A native rotation range controls the orientation of the shape in degrees. Both controls affect a live vector drawing and textual summary immediately. This chapter is a decorative sky print study, not astronomical observation, moonrise prediction, time calculation or a depiction of real phase for any date or location.

The initial phase is Full and rotation is zero. The SVG shows a single pale moon disk in a rounded dark rectangular panel. The strip text is `FULL · 0°`. Selecting Crescent adds a dark circular overlay offset within the vector scene to suggest a crescent. Selecting Half instead uses a dark filled half-disk path. The rotation control applies the same rotation around the center to the entire group of moon shapes. A rotation of the Full disk changes the group transform and summary, although the circle itself is rotationally symmetric and can look unchanged.

There is no animation loop, automatic time-based progression or phase transition timer. The visible shape changes as a result of a native input event, and the script constructs new SVG nodes for the chosen state.

## Vector state and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#phase` | select | Full, Crescent, Half |
| `#angle` | range input | Min 0, max 360, initial 0, default native step 1 |
| `#moon` | SVG | viewBox 0 0 240 180; static accessible label Decorative moon ornament |
| `#summary` | textual strip | Uppercase selected phase and numeric angle followed by degree symbol |
| `#status` | status paragraph | Present, unused by current script |

The phase string and numeric range value are read from the native controls. The script creates a group with a transform of the form rotate(angle 120 90), centered at the same coordinates as the pale disk. It then appends a single disk circle, optionally appends a dark mask-like shape, replaces the SVG contents with a stationary rounded rectangle followed by the group, and writes the summary via textContent. The rectangle does not rotate. The native range provides the ordinary user bounds; this is not an application-level public setter or arbitrary geometry API.

| Vector element | Actual source geometry and color |
| --- | --- |
| Backdrop | Rounded rect 240×180, radius12, fill #253453 |
| Base moon | Circle center(120,90), radius55, fill #f8dfb5 |
| Crescent overlay | Dark circle center(140,75), radius51, fill #253453 |
| Half overlay | Dark path M120 35 A55 55 0 0 1 120 145 Z, fill #253453 |
| Group transform | Rotation around (120,90), only the disk and selected overlay |

The dark shapes mimic masking by using the same dark color as the panel. There is no actual SVG mask or physical model of shadows. The crescent circle geometry is stylized; its offset and radius are fixed and not derived from an illuminated fraction. A different phase selection recreates the inner group, so downstream consumers should not attach their own handlers directly to a generated circle and expect that exact node to persist.

## Worked shape and rotation sequence

Start with Full and zero, confirm `FULL · 0°` and a group containing the single pale disk. Choose Crescent. The group now contains two circles and the summary reads CRESCENT · 0°. Move the range to 90 degrees. The summary becomes `CRESCENT · 90°` and the group transform becomes rotate(90 120 90). The relative offset of the dark circle rotates together with the pale circle, so orientation changes without changing the disk sizes.

Choose Half while retaining 90. The overlay is now the dark SVG path rather than the offset circle, and the summary identifies HALF · 90°. Change the range to 180, then 360. At 360 degrees the group transform remains rotate(360 120 90) and the summary reports 360 rather than normalizing it to zero. Visually, full-turn orientation is equivalent to zero. Switch back to Full while leaving angle360. The group has only the base circle, and the summary remains FULL · 360°. If the disk looks the same, inspect its textual value and transform rather than assuming rotation failed. Set the angle to zero to return to the initial state, or reload the document.

The controls do not contain a Reset button. A user can restore initial values by selecting Full and setting the range to zero. The range does not represent the passage of real time, and changing phase does not automatically modify the stored angle.

## Keyboard and presentation

Use Tab to reach the labeled select and native range. The slider supports its browser's native keyboard interaction, typically arrow keys and endpoints such as Home and End; the component does not define custom key handlers. The angle text supplements the visual orientation. Changing a phase or angle replaces only SVG descendants, not the controls, so their DOM identities remain stable.

The SVG has the static label Decorative moon ornament. It does not update that label to include the phase or angle, and the summary is not explicitly a live region. The status element is present but unused. A screen reader or keyboard-only usability evaluation should verify whether the textual summary is discoverable after a change; do not claim that the SVG announces dynamic values automatically. The drawing scales through the viewBox and shared SVG sizing style, and the scene stacks at widths up to 660 pixels. Reduced-motion rules are provided but the drawing itself requires no motion playback.

## Limits and review checklist

- Verify phase selection changes actual SVG node types and coordinates, not just the strip text; check Full removes the overlay and changing phase preserves angle.
- Verify range endpoints, 90/180/360-degree transform centered at (120,90), and return to zero. The physical geometry is stylized; do not claim astronomical precision.
- The existing browser fixture selects Crescent, sets angle90, checks CRESCENT · 90° and the exact SVG group rotation property. Half, Full and360 sequences are additional review cases, not all asserted in the hosted fixture.
- There is no date input, forecast, astronomical ephemeris, animation clock, vector download, persisted configuration or remote data. Use only an imagined decorative moon design.
- Preserve native range labeling, text summary, stationary dark backdrop and reduced-motion layout when adjusting visual styling.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/moon-ornament/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`moon-ornament.css`](moon-ornament.css) defines the scene and responsive controls, [`moon-ornament.js`](moon-ornament.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/moon-ornament.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/moon-ornament/` and stop the development server when finished. In the published gallery, select Moon Ornament and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-moon-ornament`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/moon-ornament" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-moon-ornament/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=moon-ornament PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
