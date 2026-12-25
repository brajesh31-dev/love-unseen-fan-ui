# Club Badges

Assign a campus club badge to each fictional attendee and count badges by category.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Club Badges campus scene](assets/club-badges.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Assignment model and DOM contract](#assignment-model-and-dom-contract)
- [Worked counting and reassignment example](#worked-counting-and-reassignment-example)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Club Badges is a fictional campus assignment ledger. It uses four already supplied fictional student choices and three badge categories. Choosing a student, choosing a badge and clicking Assign badge creates a local paper card showing the student's name and assigned category. The summary counts assigned students by category, not the number of clicks or an official campus attendance register.

The initial student and badge selects display Yuuko and Art, but no assignment has been made until the button is activated. A fresh document shows an empty card container and the summary Art: 0 / Books: 0 / Music: 0. Select Student from Yuuko, Koharu, Kakeru or Ushio; select Badge from Art, Books or Music. The categories are text names in the source, not generated emblems, club affiliation records, credentials or access badges. In particular, Music is a fictional category label; no sounds are played or produced.

An assignment becomes visible only after clicking Assign badge. Changing either dropdown alone does not mutate the already recorded assignments. Reassigning the same student changes the existing entry to the new category, and the count is recalculated from all current entries. The operation does not create another card for the same student, and it does not select, notify, enroll or contact an actual person.

## Assignment model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#name` | select | Yuuko, Koharu, Kakeru, Ushio |
| `#badge` | select | Art, Books, Music |
| `#assign` | button | Records or replaces student's local category |
| `#badges` | rendered card container | One card per recorded student |
| `#summary` | text strip | Counts in order Art / Books / Music |
| `#status` | status paragraph | Present but not assigned in script |

The internal model is an initially empty plain object whose keys are the fictional student names, with one value per key. Each click assigns the selected badge string to the selected student key, followed by a redraw. Existing values are overwritten for existing keys; there is no independent list of previous assignments, and no second badge per student. The normal input options constrain supported values; the script has no exported API for adding people, arbitrary categories or validating outside data.

The redraw replaces the card container children using Object.entries of the model. For each pair it creates a div with class card and literal text of the form Name · Category. The summary maps the fixed category order, counts model values that exactly match each category, and joins the resulting text with slash separators. Zero categories remain visible in the summary instead of disappearing. The card order is the object's insertion order for normal provided names; reassigning an existing student does not change that key's position.

The card div elements are not buttons and have no editing controls. Assignment changes occur through the two selects and shared action; the display is read-only. The count is derived from the latest assignments, not an accumulation of previous clicks.

## Worked counting and reassignment example

Start with the unrecorded Yuuko/Art selects and choose Assign badge. A card Yuuko · Art appears, and the summary reads Art: 1 / Books: 0 / Music: 0. Change Student to Koharu and Badge to Music. Until you activate the button, the card list still contains only Yuuko. Choose Assign badge: a second card appears, Koharu · Music, and the summary is Art: 1 / Books: 0 / Music: 1.

Choose Yuuko again and select Books. Click Assign badge, and inspect both cards. Yuuko · Art is replaced by Yuuko · Books, while Koharu · Music remains. The summary is Art: 0 / Books: 1 / Music: 1. Click Assign badge again with the same choices: no extra card appears and the counts do not increase.

Select Kakeru, choose Music, and record. Select Ushio, keep Music, and record. There are now four assigned students: one Books and three Music, with Art zero. The summary equals Art: 0 / Books: 1 / Music: 3. Reassign Koharu to Art to observe one decrease in Music and one increase in Art; the total distinct assignments remains four. This sequence demonstrates category transfer rather than duplicate registration.

Under the fixed choices the maximum total number of assigned students is four, and any single category can have zero to four. There is no remove or unassign control, no unassigned badge option and no reset button. Reload starts the local model from empty without contacting an account or modifying a real membership.

## Keyboard and presentation

Navigate the labeled native Student and Badge selects, then Assign badge with Tab and normal browser select controls. Native button activation supports keyboard use. The script does not replace the controls or automatically shift focus to the card list when assigning; the cards are plain text divs, not additional focus stops. The output always identifies categories via text, so interpretation does not depend on a uniquely colored badge alone.

The summary is not explicitly a live region, and the status paragraph is present but unused. Do not automatically assert that a screen reader announces each updated category count; interface output and assistive announcement behavior are different concerns. The common stylesheet provides visible focus, paper card layout and a responsive single-column scene at narrow widths, with reduced-motion styles. The assigned category is text, not a generated badge illustration or stamped animation.

## Limits and review checklist

- Verify empty model, default click, dropdown-only changes, current count transfer, repeated identical assignment, four distinct records, zero categories, and local reset by reload.
- Preserve the rule of one current badge per fictional student and the category order. Adding extra students or badge types would require changing both the input options and the summary model, not merely recoloring a card.
- The existing browser fixture assigns default Yuuko/Art, chooses Koharu/Music, assigns and checks count text matches Art1 and Music1. Reassignment, duplicates and total capacity examples are additional source-specific review scenarios.
- No real student data, access pass, official affiliation, authorization system, attendance service, badge image generation, storage, export or external communication exists. Do not enter or share private student records.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/club-badges/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`club-badges.css`](club-badges.css) defines the scene and responsive controls, [`club-badges.js`](club-badges.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/club-badges.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/club-badges/` and stop the development server when finished. In the published gallery, select Club Badges and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-club-badges`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/club-badges" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-club-badges/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=club-badges PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
