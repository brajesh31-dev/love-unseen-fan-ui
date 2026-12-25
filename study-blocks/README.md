# Study Blocks

Allocate study blocks between three fictional subjects within a fixed time budget.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Study Blocks campus planning scene](assets/study-blocks.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Budget model and DOM contract](#budget-model-and-dom-contract)
- [Worked budget and overflow examples](#worked-budget-and-overflow-examples)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Study Blocks compares three independent fictional study durations against a reference budget of 120 minutes. A native range for Literature, Art and Music controls the planned duration of each subject. The paper panel shows the three chosen durations with native progress indicators; the summary tells the reader how many minutes remain under the budget or how far the total exceeds it.

The initial values are thirty minutes each, for a total of 90 and a strip reading `30 MIN LEFT`. Increasing Literature to sixty while keeping thirty each for Art and Music makes the sum exactly120 and the summary becomes `0 MIN LEFT`. Increasing Literature to ninety instead makes the sum150 and the summary becomes `30 MIN OVER`. The component reports overflow but does not enforce the total budget: the sliders remain independently adjustable. The original description's phrase within a fixed time budget should be understood as a comparison goal, not as a promise that the total is clamped or automatically rebalanced.

The chapter is an imagined allocation tool, not a study timer, calendar reservation, performance record or automated timetable. No actual time is blocked, scheduled or sent to a service by changing a slider.

## Budget model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#a` | range input | Literature 0–120 minutes, step15, default30 |
| `#b` | range input | Art 0–120 minutes, step15, default30 |
| `#c` | range input | Music 0–120 minutes, step15, default30 |
| `#blocks` | rendered card container | Three subject cards, each with text and native progress |
| `#summary` | text output | MIN LEFT or MIN OVER relative to 120 |
| `#status` | status paragraph | Present but not assigned |

The script reads the three range values directly and converts them to numbers. It adds them with reduce and rebuilds the card container with one card per subject, in order Literature, Art, Music. Each card contains a strong text label consisting of the subject name, the current numeric duration and min. It also creates a native progress element, sets its maximum to120 and its value to the selected subject duration. These are three independent progress indicators relative to the full reference budget; they are not segments of a shared meter normalized to the total selected time.

The summary compares the sum to120. At or below120 it displays 120 minus the sum followed by MIN LEFT. Above120 it displays the sum minus120 followed by MIN OVER. Exact equality therefore uses the left branch and displays 0 MIN LEFT, not a separate complete state. No result is committed or submitted: a shared input handler from each slider triggers the calculation and redraw immediately.

Each native range supports nine regular values from0 to120 in15-minute increments. Since the individual sliders are independent, their ordinary legal total ranges from0 to360. The greatest possible displayed excess is240, and the greatest remaining budget is120. The script does not disable or move the other sliders to prevent an over-budget combination; it also does not apply a separate maximum to the sum.

## Worked budget and overflow examples

| Literature | Art | Music | Expected summary |
| --- | --- | --- | --- |
| 30 | 30 | 30 | 30 MIN LEFT |
| 60 | 30 | 30 | 0 MIN LEFT |
| 90 | 30 | 30 | 30 MIN OVER |
| 0 | 0 | 0 | 120 MIN LEFT |
| 120 | 0 | 0 | 0 MIN LEFT |
| 120 | 120 | 120 | 240 MIN OVER |

Start with the default, move Literature to90 and observe the over-budget warning. The Literature progress value is90 out of120; Art and Music remain30 out of120 each. Do not mistake the individual progress indicators for a single pie or stacked allocation chart. Reduce Literature to60 to restore the exact budget. Reduce Art to15 and observe 15 MIN LEFT, then increase Music from30 to45 and the total returns to120.

Set every slider to0 to verify that all three progress indicators are empty and the summary shows120 remaining. Set all three to120 to explore the independent bound: each progress reaches its own maximum and the sum exceeds the shared comparison budget by240. The interface intentionally permits this proposed allocation so the user can inspect and correct it. Reload returns the default thirty minutes per subject; no separate clear, reset, or confirmation control is present.

The controls express minutes, not start times and destinations. The sequence of adjustments does not represent a timetable or conflicts between real lessons. For an actual study plan, a separate scheduling tool would be required to consider dates, breaks and availability.

## Keyboard and presentation

Use Tab to reach each labeled range and adjust it using native keyboard interaction. The step15 makes the ordinary range movement discrete. The code does not define additional keyboard shortcuts, custom slider thumbs or cross-slider focus management. Draw replaces the card and progress nodes but not the control elements, leaving focused sliders stable during updates.

Each card exposes its duration as text in addition to the native progress element. The progress element does not have an explicit label or aria-labelledby association in this source, and the neighboring text is separate; do not claim the generated progress indicators have individualized accessible names without testing or improvement. The summary is visible text but not an explicit live region; the separate status paragraph is unused. This matters when estimating whether a screen reader automatically announces new values.

The shared CSS provides focus outlines and a one-column layout on narrow widths. No timing animation or visual progress is required for the budget calculation. Reduced-motion styles preserve the immediate numeric behavior.

## Limits and review checklist

- Verify all individual range values/steps, native progress max/value, total remaining/excess, exact equality and both extreme combinations. The target is a soft comparison, not a hard cap; do not label the over-budget state a rejected allocation.
- Keep subject names and cards in source order, and compute the summary from all three values without reducing another choice silently.
- The existing browser fixture verifies default30 MIN LEFT then moves Literature to90 and verifies30 MIN OVER. The exhaustive ordinary-value combinations and additional progress scenarios above are useful review cases rather than claims that the existing hosted browser fixture has enumerated all of them.
- There is no date, schedule, calendar integration, time tracking, autosave, grade/attendance collection or account. Use fictional planning values only.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/study-blocks/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`study-blocks.css`](study-blocks.css) defines the scene and responsive controls, [`study-blocks.js`](study-blocks.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/study-blocks.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/study-blocks/` and stop the development server when finished. In the published gallery, select Study Blocks and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-study-blocks`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/study-blocks" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-study-blocks/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=study-blocks PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
