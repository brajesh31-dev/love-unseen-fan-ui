# Memory Constellation

Link illustrated memory cards to fictional dates and short personal notes; filter the constellation, reorder entries by date and undo changes.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing twilight-journal illustration used by the standalone Memory Constellation example](assets/memory-constellation.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [State and rendering](#state-and-rendering)
- [Worked example](#worked-example)
- [Keyboard and responsive behavior](#keyboard-and-responsive-behavior)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

The first twilight-journal chapter combines the illustrated character scene with a working paper timeline. Its four native motif buttons show cropped portions of the existing scene and select a motif independently of the filter. The practical purpose is to organize invented memories, not to store a real diary, personal photographs or calendar entries. Initially the Crescent motif is selected, the filter is All motifs, the date field contains `2026-07-10`, the note is Sky postcards, the timeline is empty, and the summary reads `0 SHOWN · 0 PINNED`.

Select a motif, choose a date and enter a short fictional note. Pin memory creates a card showing the chosen motif and date. Change the motif or date and pin a second card. The display sorts visible cards by their ISO-format date rather than displaying insertion order. This is automatic sorting, not a drag-to-reorder feature. All motifs restores an unfiltered view; the individual motif choices only filter the display. Undo pin removes the last chronological **insertion**, regardless of current filter or sorting.

## State and rendering

| DOM selector | Native element or role | Actual behavior |
| --- | --- | --- |
| `#portraits` | generated button container | Four buttons with text, portrait crop and accessible motif/person label |
| `#date` | date input | Date string used when pinning |
| `#note` | text input | Native maximum length 60; JS trims leading/trailing whitespace |
| `#save` | button | Requires nonempty date and trimmed note, appends a new entry |
| `#undo` | button | Disabled in empty state; pops one most-recent insertion |
| `#filter` | select | All motifs, Crescent, Star, Rose sky, Cloud |
| `#timeline` | rendered articles | Date-sorted, filtered cards with note text |
| `#summary` | text output | Shown count versus all pinned entries |
| `#status` | status paragraph | Validation, pin, undo messages |

The internal model starts with selected index zero and an empty entries array. The motif/person pairs are Crescent/Koharu, Star/Kakeru, Rose sky/Yuuko and Cloud/Ushio. Selecting a button changes only the selected index; it does not create a memory or force the filter to match. Saving creates an object containing motif index, date string, and trimmed note. Filtering produces a separate array, then sorts it by date with `localeCompare`; the stored insertion order remains available for undo.

Each render replaces the generated motif buttons and timeline cards. A selected motif has `aria-pressed="true"`; the others have false. The labels are composed as motif, separator and fictional person, such as Star • Kakeru. Card text is assigned via DOM text content, not interpolated as HTML. Native input maximum length is not an independent server-side validation; the script does not implement a server or a custom text-length schema.

## Worked example

Start with a fresh document. Choose Star and pin the default July 10 note. The timeline contains Star and the summary becomes `1 SHOWN · 1 PINNED`. Choose Crescent, set July 1, enter a fictional note such as Paper lanterns and pin again. The July 1 card appears above the July 10 card despite being added second. Summary is `2 SHOWN · 2 PINNED`.

Filter Star: the July 10 card remains, and the summary says `1 SHOWN · 2 PINNED`. Select Undo pin while the Star filter is still applied. The last insertion was the hidden Crescent card, so the visible Star card remains and the total drops to one. The summary becomes `1 SHOWN · 1 PINNED`. Filter All motifs to inspect the remaining card, then undo again. Both counts return to zero and Undo pin is disabled.

For an invalid example, clear the date or enter only whitespace in the note and choose Pin memory. The script reports Enter a date and note, without adding a card. The current script permits different entries with the same date, note or motif; it does not implement duplicate detection, editing or deletion of individual cards. A note containing angle brackets is rendered as literal text; do not use real private content to test that property.

## Keyboard and responsive behavior

Use Tab to reach the motif buttons, date, note, save, undo and filter using normal HTML focus order. The buttons respond to keyboard activation. On motif selection, the render rebuilds the buttons and explicitly restores focus to the chosen replacement button; this is different from an arrow-key roving-tabindex pattern. A pin, undo or filter rebuilds the generated content without that motif-focus restoration parameter. Do not claim a specialized keyboard shortcut or automatic focus behavior beyond the implementation.

The visual scene stacks into one column at widths up to 660 pixels. The motif grid uses four columns on larger widths; up to 390 pixels it switches to two. The pin animation on a memory card is a short transform/opacity effect; the stylesheet's reduced-motion media query disables animation and transition. Visible focus outlines and text counts are provided without relying only on picture color, but these do not constitute a complete assistive technology audit.

## Limits and review checklist

- Empty timeline, default motif and disabled undo are expected defaults. Reloading resets the in-memory model; no save-to-disk or account synchronization exists.
- Keep sorting and insertion-based undo distinct when changing the model. Test a filtered hidden insertion, duplicate dates and empty validation.
- Preserve the selected button's accessible name and focus on its rebuilt node. Compare visible count and total count, since hidden entries remain in the model.
- The actual existing fixture presses Enter on Star, confirms the new focused label, pins July 10 then July 1, checks date order, filters Star and checks Undo on the hidden insertion. Its results concern these actions, not every imaginable edit or device.
- Test the original local illustration loading and the timeline at narrow widths. Never publish a private memory or real identifying photo in a report.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/memory-constellation/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`memory-constellation.css`](memory-constellation.css) defines the scene and responsive controls, [`memory-constellation.js`](memory-constellation.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/memory-constellation.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/memory-constellation/` and stop the development server when finished. In the published gallery, select Memory Constellation and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-memory-constellation`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/memory-constellation" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-memory-constellation/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=memory-constellation PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
