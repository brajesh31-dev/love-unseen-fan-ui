# Meeting Slip

Compare two proposed fictional meeting windows and show exact overlap.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated twilight meeting-slip scene](assets/meeting-slip.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Time model and DOM contract](#time-model-and-dom-contract)
- [Worked boundary examples](#worked-boundary-examples)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Meeting Slip is a local same-day time-window comparison. The visual panel displays an overlap duration and two paper rows with the length of each proposed window. Its four native time inputs represent two independent fictional intervals, not a scheduling integration. There is no meeting creation button, event invitation, timezone entry or calendar lookup. Changes recalculate immediately on the input event.

On the initial document the first window is 17:00–18:30 and the second 18:00–19:00. The first proposed duration is 90 minutes, the second 60 minutes, and the shared portion is 30 minutes. The large textual result reads `30 min overlap`, while the two paper rows read Window 1 · 90 min and Window 2 · 60 min. These are textual duration cards; although the output container is named bars, the current script does not draw a proportional timeline or a graphical overlap band.

## Time model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#a` | time input | 17:00, first start |
| `#b` | time input | 18:30, first end |
| `#c` | time input | 18:00, second start |
| `#d` | time input | 19:00, second end |
| `#overlap` | result paragraph | 30 min overlap at initial values |
| `#bars` | paper-row container | Two individual duration rows: finite duration or unavailable |
| `#summary` | strip span | Present, not updated in this script |
| `#status` | status paragraph | Present, but not used for overlap announcements |

The script splits each input value at the colon and converts hours and minutes to a total of minutes from the beginning of the same nominal day. With starts A and C and ends B and D, the overlap is the smaller end minus the larger start, bounded below at zero:

```text
overlap = max(0, min(B, D) - max(A, C))
duration of each window = max(0, end - start)
```

For inverted intervals, or a nonfinite overlap, it displays Check windows instead of presenting the overlap as valid. Equal start/end is allowed and yields a zero-duration window. Touching boundaries produce zero minutes shared; they do not produce a one-minute intersection. The formula has no epoch, date, timezone, seconds handling or daylight-saving conversion. Native time fields determine the ordinary valid input format. The code does not provide a separate validation API for strings supplied outside that control.

Each input's `oninput` points to the same draw function. The main overlap text is updated and both duration rows are replaced. Row text is assigned as text content. The input elements themselves remain stable; no data is persisted in the local browser or sent elsewhere by this example's interaction.

## Worked boundary examples

| First window | Second window | Expected main result |
| --- | --- | --- |
| 17:00–18:30 | 18:00–19:00 | 30 min overlap |
| 17:00–18:30 | 19:00–19:30 | 0 min overlap |
| 17:00–18:30 | 18:30–19:00 | 0 min overlap |
| 17:00–19:00 | 17:30–18:00 | 30 min overlap |
| 17:00–17:00 | 17:00–19:00 | 0 min overlap |
| 20:00–18:30 | 18:00–19:00 | Check windows |

Try the default, then move the second start forward to 19:00 while leaving its original end at 19:00. It is a zero-duration second window and does not overlap the first. Set the second end later to make a non-overlapping positive-duration window. Move the second start to 18:30 while leaving the end later, then observe the boundary-touch case. For a fully contained interval, set the first end to 19:00 and the second window to 17:30–18:00; the overlap matches all 30 minutes of the smaller window.

For an inverted window, move a start after its corresponding end. The main result changes to Check windows; the corresponding finite duration row is clamped to 0 min. Clearing a time input is a different invalid state: the main result is Check windows, and the affected duration row reads Window 1 · unavailable or Window 2 · unavailable, depending on the field cleared. A row is unavailable whenever either of its endpoints is nonfinite. The other row continues displaying its own duration if both of its endpoints are finite. If both windows have a missing endpoint, both rows are unavailable. Restore the missing values to recalculate the overlap and both durations immediately. This explicit unavailable state replaces the previous NaN min display; it is not a zero-minute duration.

## Keyboard and presentation

All four time inputs have visible labels and native time selection behavior. Use Tab to navigate between them and the input methods available in your browser, such as typing or arrow-key movement within supported segments. There is no custom calendar popup, application-specific keyboard shortcut or special confirmation step. If a browser's native time picker differs in format, test the displayed and computed values rather than assuming the internal UI controls are identical.

The large overlap paragraph is not explicitly an `aria-live` output, and the status paragraph is unused. It is therefore important to distinguish textual availability from automatically announced changes for assistive technology. The paper duration cards use a shared responsive layout that stacks the scene and controls at 660 pixels or below, with focus styling and reduced-motion rules. No animation is required to calculate the overlap.

## Limits and review checklist

- Test valid overlapping intervals, disjoint intervals, equal boundaries, a contained window, inverted ranges and cleared input.
- Review the individual window durations as well as the main overlap. Missing endpoints must display unavailable only on their affected rows, and restoring valid inputs must restore numeric durations. A finite inverted interval remains a separate Check windows case with a clamped zero duration.
- Cross-midnight intervals such as 23:00–01:00 are inverted in this same-day model and produce Check windows; they are not interpreted as tomorrow's end.
- The browser fixture retains the initial 30-minute and second-start-at-19:00 zero-minute checks. It also verifies duration rows, clears and restores each of the four time inputs independently, checks both rows unavailable together, verifies a touching boundary and a finite inverted interval, and restores the initial 30-minute result. Other examples above remain useful additional manual review scenarios.
- Never submit a live meeting, attendance record or real calendar availability; this interface is a fictional local exercise.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/meeting-slip/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`meeting-slip.css`](meeting-slip.css) defines the scene and responsive controls, [`meeting-slip.js`](meeting-slip.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/meeting-slip.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/meeting-slip/` and stop the development server when finished. In the published gallery, select Meeting Slip and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-meeting-slip`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/meeting-slip" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-meeting-slip/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=meeting-slip PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
