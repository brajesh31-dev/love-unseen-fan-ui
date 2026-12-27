# Love Unseen Beneath the Clear Night Sky – Unofficial Fan UI

25 independent functional twilight stationery, friendship, campus, decorative sky, accessibility-minded print and paper craft tools. Inspired by [Love Unseen Beneath the Clear Night Sky](https://sh-anime.shochiku.co.jp/kakekoi/en/), ranked #4 in [Anime Corner Summer 2026 Anime of the Season](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). This is an unofficial non-endorsed fan project; all anime IP rights remain with their owners. MIT covers original software only, not anime IP or fan illustrations. Original generated fan-inspired artwork, no official art or copied frames. Local fictional data, no external actions.

[Live illustrated gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/) · [Design notes](DESIGN.md) · [Verification workflow](.github/workflows/gallery.yml) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

![Original unofficial fan-inspired university friends enjoying tea and postcards by a twilight window.](art/diary-cover.webp)

## Contents

- [Project at a glance](#project-at-a-glance)
- [Use the gallery](#use-the-gallery)
- [Run locally](#run-locally)
- [The visual direction](#the-visual-direction)
- [Components](#components)
- [Interaction guide](#interaction-guide)
- [Worked native recipes](#worked-native-recipes)
- [Architecture diagram](#architecture-diagram)
- [Developer and governance guides](#developer-and-governance-guides)
- [Source and package layout](#source-and-package-layout)
- [Offline archive commands](#offline-archive-commands)
- [Verification](#verification)
- [Accessibility and responsible examples](#accessibility-and-responsible-examples)
- [Security and data boundaries](#security-and-data-boundaries)
- [Distribution status](#distribution-status)
- [Troubleshooting](#troubleshooting)
- [Contributing and rights](#contributing-and-rights)

## Project at a glance

Love Unseen Fan UI is a static collection of browser-based interface studies, not a recreation of an anime episode or a service for exchanging real correspondence. The gallery is organized as a twilight journal. A reader can browse its 25 chapter cards, find a particular activity, open a working preview, and visit the independent component page. Designs range from a dated memory constellation and a fictional invitation ledger to a decorative print proof. The genre-inspired artwork gives each chapter context; the useful part is the browser interaction and its underlying local state.

| Detail | Current source baseline |
| --- | --- |
| Functional chapters | 25 independent directories |
| Gallery groups | Correspondence (7), Sky & print (6), Campus (6), Paper craft (6) |
| Implementation | Static HTML, CSS and JavaScript; no component runtime dependency |
| Art | 26 WebP files expected by the Pages artifact gate, including the gallery cover |
| Browser verification | Chromium, 930, 390 and 320 px widths; reduced motion at 320 px |
| Local package checks | 25 component archives plus one umbrella archive |
| Source manifest version | 0.1.0 |
| Distribution | Historical local illustrated source archives; current GitHub verified strict v0.1.0 24 eligible + umbrella |

The preserved predecessor verification revision is [source commit e17d006](https://github.com/brajesh31-dev/love-unseen-fan-ui/commit/e17d006294aabeda2acc732d0c3f9929efd3c70d). The existing [Pages run](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions/runs/51382153197) succeeded for that commit. The [CodeQL Setup run](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions/runs/51499981407) reports overall success, but its Analyze (javascript-typescript) job failed during Perform CodeQL Analysis; Analyze (actions) and Adjust Configuration succeeded. This is not a successful JavaScript/TypeScript security analysis or a current clean-security finding. Those are historical results, not a guarantee that later revisions pass until their own checks complete. This source audit uses baseline 1bc455e7509baf075df9ff353b51acbba36c6608. The earlier results remain historical evidence, not a new scan/deploy. This documentation does not add a chapter or publish registry archives.

## Use the gallery

Open the [public journal](https://brajesh31-dev.github.io/love-unseen-fan-ui/) and use **Open the twilight journal** to reach the index. Search by the words in a chapter name or description, or choose one of the four categories. A matching card contains the illustration, the chapter label, a preview action and a standalone link. The working preview is an embedded local page; selecting a different chapter loads a different example. The corresponding standalone link opens the same component outside the gallery.

Start with a concrete interaction rather than judging by a static card. Try an invitation, choose a response and observe the attendance count. Try the constellation example and create a dated fictional entry, filter it, then undo. Try the paper craft collection and compare its visual effects against the text or count that accompanies each change. When a control shows a derived quantity, confirm the quantity changes as well as its decorative rendering.

The preview state is for demonstration. It is not a shared address book, booking service, astrophysical model, school records database, or personal journal backup. Do not use real people, contact details or confidential notes as test data.

## Run locally

Clone or download the source through GitHub. No build step is required to view the static components.

```sh
git clone https://github.com/brajesh31-dev/love-unseen-fan-ui.git
cd love-unseen-fan-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000/` in your browser. Stop the server with Ctrl+C when finished. Serve from the repository root so the gallery, component folders and relative illustration paths remain intact. The loopback binding is deliberately local; do not expose the repository through a public file server.

A standalone component can also be served from its own directory. For example:

```sh
cd memory-constellation
python3 -m http.server 8001 --bind 127.0.0.1
```

Open `http://127.0.0.1:8001/`. Keep the component HTML, CSS, JavaScript and assets together. The gallery and a standalone component do not require the Playwright test runtime to run. Browser test installation is a separate development task.

## The visual direction

The visual system is described in [DESIGN.md](DESIGN.md): pearl paper, rose pink and navy ink form the letterpress journal. Its hero and correspondence examples use illustrated stationery, while each component has its own local behavior. The gallery groups organize similar activities without requiring a common application state.

![Original fan-inspired Memory Constellation illustration, navy and pearl twilight journal scene.](memory-constellation/assets/memory-constellation.webp)

The constellation illustration is evidence of the component's theme, not its behavior. Its selection, fictional dates, sorting, filter and undo are separate UI operations. Other chapters use decorative surface properties such as border thickness, color, paper folds, selected tiles or layout. Motion and color supplement the corresponding real HTML controls and visible result text rather than replacing them.

This edition uses standalone HTML/CSS/JS examples. It does not promise a native custom-element API, framework adapter, typed public SDK or fully generalized shared application store. Those would require separate implementation and tests.

## Components

- [Memory Constellation](memory-constellation/): Link illustrated memory cards to fictional dates and short personal notes; filter the constellation, reorder entries by date and undo changes. · [Existing Correspondence illustration](memory-constellation/assets/memory-constellation.webp)
- [Invitation RSVP](invitation-rsvp/): Record invited friends and their local fictional RSVP, with attendance count. · [Existing Correspondence illustration](invitation-rsvp/assets/invitation-rsvp.webp)
- [Meeting Slip](meeting-slip/): Compare two proposed fictional meeting windows and show exact overlap. · [Existing Correspondence illustration](meeting-slip/assets/meeting-slip.webp)
- [Conversation Deck](conversation-deck/): Deal a gentle fictional conversation prompt, skip it or mark it complete; replay the deck. · [Existing Correspondence illustration](conversation-deck/assets/conversation-deck.webp)
- [Postcard Composer](postcard-composer/): Compose a fictional postcard with live text, formatting and local text export. · [Existing Correspondence illustration](postcard-composer/assets/postcard-composer.webp)
- [Envelope Index](envelope-index/): File sample memories into envelope categories then filter or delete individual slips. · [Existing Correspondence illustration](envelope-index/assets/envelope-index.webp)
- [Texture Caption](texture-caption/): Arrange accessible text descriptions for a fictional textured scrapbook; choose a tactile motif and preview both text and pattern. · [Existing Correspondence illustration](texture-caption/assets/texture-caption.webp)
- [Moon Ornament](moon-ornament/): Change fictional paper moon phase and orientation in a decorative diagram; not astronomical predictions. · [Existing Sky & print illustration](moon-ornament/assets/moon-ornament.webp)
- [Constellation Drawing](constellation-drawing/): Connect paper star points into a decorative constellation drawing, with undo and clear. · [Existing Sky & print illustration](constellation-drawing/assets/constellation-drawing.webp)
- [Twilight Gradient](twilight-gradient/): Mix paper-print gradient endpoint colors and angle; preview live and display CSS string for manual copying (no clipboard API). · [Existing Sky & print illustration](twilight-gradient/assets/twilight-gradient.webp)
- [Lamp Proof](lamp-proof/): Adjust illustrated paper preview brightness and compare the resulting text contrast ratio. · [Existing Sky & print illustration](lamp-proof/assets/lamp-proof.webp)
- [Star Garland](star-garland/): Arrange a repeating decorative paper garland with configurable motif count and repeat pattern. · [Existing Sky & print illustration](star-garland/assets/star-garland.webp)
- [Postcard Puzzle](postcard-puzzle/): Solve a three-by-three sliding paper postcard motif puzzle; undo moves or reset. · [Existing Sky & print illustration](postcard-puzzle/assets/postcard-puzzle.webp)
- [Club Badges](club-badges/): Assign a campus club badge to each fictional attendee and count badges by category. · [Existing Campus illustration](club-badges/assets/club-badges.webp)
- [Study Blocks](study-blocks/): Allocate study blocks between three fictional subjects and report minutes left or over the fixed model budget. · [Existing Campus illustration](study-blocks/assets/study-blocks.webp)
- [Cafe Seating](cafe-seating/): Allocate parties to sample cafe tables with seat capacity checks and release reservations. · [Existing Campus illustration](cafe-seating/assets/cafe-seating.webp)
- [Exhibit Layout](exhibit-layout/): Place fictional exhibit stations on a four-cell paper floor plan; move or remove them and prevent duplicate station placement. · [Existing Campus illustration](exhibit-layout/assets/exhibit-layout.webp)
- [Library Shelf](library-shelf/): Filter fictional campus library books by category and toggle their local reading status. · [Existing Campus illustration](library-shelf/assets/library-shelf.webp)
- [Notebook Layout](notebook-layout/): Adjust journal column width and sample type line spacing with live page preview. · [Existing Campus illustration](notebook-layout/assets/notebook-layout.webp)
- [Embossed Card](embossed-card/): Compose a decorative embossed-card pattern using keyboard-operable cells; undo each stamp. · [Existing Paper craft illustration](embossed-card/assets/embossed-card.webp)
- [Envelope Fold](envelope-fold/): Preview a decorative folded-paper avatar, varying flap height and paper proportions. · [Existing Paper craft illustration](envelope-fold/assets/envelope-fold.webp)
- [Ribbon Palette](ribbon-palette/): Choose and reorder decorative ribbon swatches with an undoable list. · [Existing Paper craft illustration](ribbon-palette/assets/ribbon-palette.webp)
- [Sky Tile Mosaic](sky-tile-mosaic/): Paint/recolor decorative night-sky print tiles with a selected shade and count colors; Clear resets the grid. · [Existing Paper craft illustration](sky-tile-mosaic/assets/sky-tile-mosaic.webp)
- [Border Proof](border-proof/): Preview decorative print borders with varying thickness, style and ink color. · [Existing Paper craft illustration](border-proof/assets/border-proof.webp)
- [Picnic Checklist](picnic-checklist/): Manage sample picnic stationery and hospitality items with editable checklist and progress. · [Existing Paper craft illustration](picnic-checklist/assets/picnic-checklist.webp)

## Interaction guide

### Correspondence

These seven chapters explore small reversible actions rather than real communication. Memory Constellation demonstrates local draft entry, selection, search/filter and undo. Invitation RSVP records a fictional reply and computes attendance. Meeting Slip makes overlapping sample time windows visible. Conversation Deck advances through prompts without contacting another person. Postcard Composer uses a local text preview and export; Envelope Index categorizes example slips. Texture Caption relates a chosen tactile motif to text and pattern so its result does not depend only on a visual texture.

An appropriate smoke test is to change one fictional record, observe the resulting displayed count or derived text, and use the available reversal mechanism. Do not infer from the theme that the control sends invitations, accesses a calendar, or saves entries remotely.

### Sky & print

These six examples use abstract night-sky and print design metaphors. Moon Ornament adjusts a decorative illustration, Constellation Drawing connects points on a paper motif, and Twilight Gradient exposes a CSS-like color result. Lamp Proof lets a reader inspect a sample contrast ratio; it is not a full application accessibility evaluation. Star Garland repeats ornament motifs, and Postcard Puzzle provides a small sliding puzzle with undo/reset.

The geometric examples are paper-design studies, not astronomical calculations or forecasts. Their use is to compare visible changes with actual input constraints and result text. The CSS readout is a local text string for manual copying, not a clipboard API or remote design submission.

### Campus

The six campus examples use fictional club badges, study time units, cafe tables, exhibits, library records and notebook typography. Study Blocks reports left/over with respect to a sample budget without rejecting over-budget selections; Cafe Seating checks a local table capacity. Exhibit Layout prevents a duplicate station from being placed twice. Library Shelf filters sample books and toggles reading status. Notebook Layout varies a journal column and the sample line spacing.

These examples teach independent state, validation, and presentation of derived data. They must not be treated as a live seating plan, personal schedule, school register or loan system.

### Paper craft

The remaining six chapters cover an embossed pattern, folded-paper avatar, ribbon ordering, decorative sky tiles, border style and sample picnic checklist. Embossed Card makes keyboard-operable selections. Ribbon Palette demonstrates reversible ordering. Sky Tile Mosaic keeps a count of local shade choices; Border Proof reflects selected width/style in the example; Picnic Checklist counts readiness as fictional items change.

Check both the styled preview and the actual visible result. A decorative paper print is successful only when the action also changes its intended state.

## Worked native recipes

All 25 original chapters appear in the table below, with exact gallery group, source-derived input sequences and expected state grounded in existing tests. Fictional values only. Source names in Memory Constellation and HTML/fixture names in the two generic host-value controls are not repeated in candidate distribution docs. No actual invitations, external messages, reservations, personal records or file exports are executed by this documentation audit. Music is an existing text category, not sound playback.

| Group | Source chapter | Try | Expected outcome | Model boundary |
|---|---|---|---|---|
| Correspondence | [Memory Constellation](memory-constellation/index.html) | Select existing Star motif via Enter; Save. Select Crescent, choose earlier sample date 2026-07-01, Save; filter Star then Undo. | Keyboard returns to selected motif; earlier entry first; 1 SHOWN · 2 PINNED →1 SHOWN · 1 PINNED. | Filter does not delete other entries; Undo removes most recently saved record, not first chronological. Named runtime + fixed WebP held source-only. |
| Correspondence | [Invitation RSVP](invitation-rsvp/index.html) | Save default sample response, choose No and save same sample value again. | 1 ATTENDING then 0 ATTENDING. | Generic script maps host friend field to response; replaces same key, no send or RSVP communication. Named source markup not packaged. |
| Correspondence | [Meeting Slip](meeting-slip/index.html) | Observe baseline, set second start 19:00, then clear a single endpoint; restore. | 30 min overlap →0 min overlap →Check windows; affected duration unavailable, other window intact. | Same-day native time arithmetic, equal touching endpoints zero, reversed windows warning with affected duration zero; no real calendar, date or appointment. |
| Correspondence | [Conversation Deck](conversation-deck/index.html) | Mark Done, then Skip. | 1/4 COMPLETE; A favorite book? prompt. | Done Set stores current index, Skip advances cyclically without completion, Reset returns first and clears set. No communications; prompt text not actual audio. |
| Correspondence | [Postcard Composer](postcard-composer/index.html) | Enter Hello moon; select rose paper. | Hello moon, 10 CHARS, background rgb(243,220,231). | Local literal text/format and user-triggered plain text export definition; not sending, no export executed by docs audit. |
| Correspondence | [Envelope Index](envelope-index/index.html) | Add default, add Tea time in Friends, filter Friends then Delete. | 1 SLIPS, then 0 SLIPS. | Visible filtered rows not all stored slips; delete selected record only, no mailbox. |
| Correspondence | [Texture Caption](texture-caption/index.html) | Choose Waves motif, enter Wave card. | aria-label Waves decorative motif; caption Waves · Wave card. | Pattern and text paired; descriptive label does not certify complete accessibility or actual tactile asset. |
| Sky & print | [Moon Ornament](moon-ornament/index.html) | Choose Crescent and angle 90. | CRESCENT · 90°; SVG transform rotate(90 120 90). | Decorative diagram, not lunar phase prediction, actual astronomy or navigation. |
| Sky & print | [Constellation Drawing](constellation-drawing/index.html) | Select Star 2 then Star 4; Undo. | Polyline 65,30 155,40 then 1 POINTS. | Local ordered point list, not real star positions or actual directional guidance. |
| Sky & print | [Twilight Gradient](twilight-gradient/index.html) | Set angle 180 and first color #112233. | CSS readout contains 180deg and #112233. | Constructs exact CSS string and actual background; no clipboard API, manual copying text only. |
| Sky & print | [Lamp Proof](lamp-proof/index.html) | Set light 255, choose ink 255. | 21.00:1 then 1.00:1. | Actual grayscale ratio for chosen values, not full UI accessibility certification or physical lighting advice. |
| Sky & print | [Star Garland](star-garland/index.html) | Set count 9; choose Star only. | 9 spans; last glyph star. | Decorative repeating pattern, not physical construction, astronomy or audio. |
| Sky & print | [Postcard Puzzle](postcard-puzzle/index.html) | Click Tile 8 in preset board, then Undo. | SOLVED, then 0 MOVES. | Local 3×3 puzzle accepts legal adjacent move only; not physical device. |
| Campus | [Club Badges](club-badges/index.html) | Assign default sample attendee to Art, choose a different neutral synthetic host value and Music, assign. | Art: 1 and Music: 1. | Generic script maps host name/badge; same key changes category. Music is a text category only, no audio or music playback. Named fixture markup excluded from packages. |
| Campus | [Study Blocks](study-blocks/index.html) | Observe default, set first subject to 90. | 30 MIN LEFT then 30 MIN OVER. | Reports over-budget value instead of preventing it. Fictional local study allocation, not clinical, personal or real school scheduling. |
| Campus | [Cafe Seating](cafe-seating/index.html) | Hold two model seats, try size 4 same table, Release 0. | 2 SEATS HELD, cannot-fit warning, then 0 SEATS HELD. | Finite mock capacities and one party per slot. No real booking, payment or external cafe contact. |
| Campus | [Exhibit Layout](exhibit-layout/index.html) | Place default station in empty position 1 then position 3. | 1/4 STATIONS, position 3 Prints. | Moves unique local token, no actual floorplan, physical installation or route. |
| Campus | [Library Shelf](library-shelf/index.html) | Filter Art, Mark read Blue Night, enable Unread. | Initially two visible cards, then one. | Fixed fictional book catalog with Set of read status, no actual borrowing or file. |
| Campus | [Notebook Layout](notebook-layout/index.html) | Set width 60 and spacing 20. | 60% · 2.0 LINE and CSS width 60%. | Actual digital page width and line spacing; no physical measurement. |
| Paper craft | [Embossed Card](embossed-card/index.html) | Press Enter on Cell 1 blank, Undo. | 1 STAMPS then 0 STAMPS. | Decorative paper cell state and snapshot history. No physical embossing requirements. |
| Paper craft | [Envelope Fold](envelope-fold/index.html) | Set flap 80 and width 200. | 200 × 100 · FLAP 80; SVG has rect and triangular path; body height stays 100. | Pure decorative geometry, not real paper dimensions or construction instructions. Existing boundary tests inspect exact coordinates and node count. |
| Paper craft | [Ribbon Palette](ribbon-palette/index.html) | Add Rose and Sky, Move up 2, Undo. | Sky first then Rose first. | Ordered swatch snapshots preserve duplicates; first up disabled, undo restores additions/reorders all the way to empty. |
| Paper craft | [Sky Tile Mosaic](sky-tile-mosaic/index.html) | Paint first tile Indigo and second Rose, Clear. | Indigo:1/Rose:1 then both zero. | Selected shade paints/recolors, not toggles. Repaint same shade leaves count unchanged; focus restored to selected tile; Clear keeps shade. |
| Paper craft | [Border Proof](border-proof/index.html) | Set width 8 and double, then color #465d93. | 8 PX · DOUBLE, actual borderStyle double and borderTopColor rgb(70,93,147). | Actual CSS width/style/color; no physical printing or fabrication. |
| Paper craft | [Picnic Checklist](picnic-checklist/index.html) | Check Tea cups, Add default item, Reset. | 1/3 READY →1/4 READY →0/4 READY. | Reset clears completion flags, retains list. Fictional checklist only, no purchases, invites, bookings or hospitality service. |

## Architecture diagram

```mermaid
flowchart TD
  A["Original illustrated gallery"] --> B["Search and category"]
  B --> C["Independent same-origin iframe"]
  C --> D["Native UI events"]
  D --> E["Local fictional data or derived geometry"]
  E --> F["Text, CSS and SVG state"]
  E --> G["Optional user-triggered local text file"]
  H["Verified strict code-only archive"] --> I["Actual installed JS and CSS"]
  I --> J["Separate compatible synthetic host document"]
  J --> K["Native state and response-byte verification"]
```

The native source scripts are IIFEs with document-global selectors, no exported factory/custom event API. For original gallery keep matching native HTML/CSS/JS and art relative paths; strict package consumers supply matching isolated native markup/labels and independently cleared presentation. Original SEO and source gallery remain separate. See [Architecture](docs/ARCHITECTURE.md) and [Installation](docs/INSTALLATION.md).

## Source and package layout

```text
love-unseen-fan-ui/
  index.html                 gallery shell
  gallery.css                gallery presentation
  gallery.js                 index, filter and embedded preview
  art/diary-cover.webp       illustrated gallery cover
  README.md                  project guide
  DESIGN.md                  visual direction
  LICENSE                    original-code licensing boundary
  package.json               umbrella local archive manifest
  memory-constellation/      one independent chapter
    index.html
    memory-constellation.css
    memory-constellation.js
    assets/
    README.md
    LICENSE
    package.json
  tools/
    test-components.cjs
    test-gallery.cjs
    verify-all.cjs
    verify-pack.sh
  .github/workflows/gallery.yml
```

The other chapter directories follow the same independent source arrangement. Each manifest names a component at version 0.1.0 and lists the actual files included in its local illustrated archive. The umbrella's file list is also used to assemble the hosted Pages output by the existing workflow. Changing those lists is therefore a distribution and deployment change, not just a documentation edit.

You can read a chapter's existing README and inspect the actual DOM and JavaScript to understand a specific behavior. There is no promise that an arbitrary copied JS fragment will remain compatible independently of its matching HTML, CSS and assets; the verified entry point is the complete standalone chapter page.

## Offline archive commands

The commands below demonstrate local source archives. They do not install a published package by name, and they do not publish or grant rights to illustrations. The current manifests include illustrative assets; local archive tests intentionally verify those files. The verified GitHub strict code-only v0.1.0 has a separate reviewed boundary, not the illustrated source archive format. Installed browser and public GitHub version checks passed independently.

Use a temporary directory for a test install, keeping local project files unmodified. From the repository root, choose the component folder explicitly:

```sh
ROOT="$(pwd)"
TARGET=memory-constellation
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
npm pack "$ROOT/$TARGET" --pack-destination "$WORK/archives" \
  --offline --ignore-scripts --no-audit --no-fund
(
  cd "$WORK/consumer"
  npm install --offline --ignore-scripts --no-package-lock \
    --no-audit --no-fund "$WORK"/archives/*.tgz
)
ls "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-memory-constellation"
```

Use a fresh temporary workspace for each archive so the glob resolves to exactly one generated file. Inspect the package manifest and contents without running install lifecycle scripts. Remove the known temporary directory manually after reviewing its contents if you no longer need the test output. Do not run `npm publish`, add registry credentials, or redistribute the illustrated archive based on these examples.

To check the umbrella instead, use a fresh workspace and set `TARGET=.`; its local install destination is `node_modules/@brajesh31-dev/love-unseen-fan-ui/`. Use the same local archive install pattern. The individual archive commands below are short source-root examples; if running more than one, use the isolated `--pack-destination` form above to keep generated files out of the checkout.

| Component | Manifest name (local only) | Local pack command |
| --- | --- | --- |
| [Memory Constellation](memory-constellation/) | `@brajesh31-dev/loveunseen-memory-constellation` | `npm pack ./memory-constellation --offline --ignore-scripts` |
| [Invitation RSVP](invitation-rsvp/) | `@brajesh31-dev/loveunseen-invitation-rsvp` | `npm pack ./invitation-rsvp --offline --ignore-scripts` |
| [Meeting Slip](meeting-slip/) | `@brajesh31-dev/loveunseen-meeting-slip` | `npm pack ./meeting-slip --offline --ignore-scripts` |
| [Conversation Deck](conversation-deck/) | `@brajesh31-dev/loveunseen-conversation-deck` | `npm pack ./conversation-deck --offline --ignore-scripts` |
| [Postcard Composer](postcard-composer/) | `@brajesh31-dev/loveunseen-postcard-composer` | `npm pack ./postcard-composer --offline --ignore-scripts` |
| [Envelope Index](envelope-index/) | `@brajesh31-dev/loveunseen-envelope-index` | `npm pack ./envelope-index --offline --ignore-scripts` |
| [Texture Caption](texture-caption/) | `@brajesh31-dev/loveunseen-texture-caption` | `npm pack ./texture-caption --offline --ignore-scripts` |
| [Moon Ornament](moon-ornament/) | `@brajesh31-dev/loveunseen-moon-ornament` | `npm pack ./moon-ornament --offline --ignore-scripts` |
| [Constellation Drawing](constellation-drawing/) | `@brajesh31-dev/loveunseen-constellation-drawing` | `npm pack ./constellation-drawing --offline --ignore-scripts` |
| [Twilight Gradient](twilight-gradient/) | `@brajesh31-dev/loveunseen-twilight-gradient` | `npm pack ./twilight-gradient --offline --ignore-scripts` |
| [Lamp Proof](lamp-proof/) | `@brajesh31-dev/loveunseen-lamp-proof` | `npm pack ./lamp-proof --offline --ignore-scripts` |
| [Star Garland](star-garland/) | `@brajesh31-dev/loveunseen-star-garland` | `npm pack ./star-garland --offline --ignore-scripts` |
| [Postcard Puzzle](postcard-puzzle/) | `@brajesh31-dev/loveunseen-postcard-puzzle` | `npm pack ./postcard-puzzle --offline --ignore-scripts` |
| [Club Badges](club-badges/) | `@brajesh31-dev/loveunseen-club-badges` | `npm pack ./club-badges --offline --ignore-scripts` |
| [Study Blocks](study-blocks/) | `@brajesh31-dev/loveunseen-study-blocks` | `npm pack ./study-blocks --offline --ignore-scripts` |
| [Cafe Seating](cafe-seating/) | `@brajesh31-dev/loveunseen-cafe-seating` | `npm pack ./cafe-seating --offline --ignore-scripts` |
| [Exhibit Layout](exhibit-layout/) | `@brajesh31-dev/loveunseen-exhibit-layout` | `npm pack ./exhibit-layout --offline --ignore-scripts` |
| [Library Shelf](library-shelf/) | `@brajesh31-dev/loveunseen-library-shelf` | `npm pack ./library-shelf --offline --ignore-scripts` |
| [Notebook Layout](notebook-layout/) | `@brajesh31-dev/loveunseen-notebook-layout` | `npm pack ./notebook-layout --offline --ignore-scripts` |
| [Embossed Card](embossed-card/) | `@brajesh31-dev/loveunseen-embossed-card` | `npm pack ./embossed-card --offline --ignore-scripts` |
| [Envelope Fold](envelope-fold/) | `@brajesh31-dev/loveunseen-envelope-fold` | `npm pack ./envelope-fold --offline --ignore-scripts` |
| [Ribbon Palette](ribbon-palette/) | `@brajesh31-dev/loveunseen-ribbon-palette` | `npm pack ./ribbon-palette --offline --ignore-scripts` |
| [Sky Tile Mosaic](sky-tile-mosaic/) | `@brajesh31-dev/loveunseen-sky-tile-mosaic` | `npm pack ./sky-tile-mosaic --offline --ignore-scripts` |
| [Border Proof](border-proof/) | `@brajesh31-dev/loveunseen-border-proof` | `npm pack ./border-proof --offline --ignore-scripts` |
| [Picnic Checklist](picnic-checklist/) | `@brajesh31-dev/loveunseen-picnic-checklist` | `npm pack ./picnic-checklist --offline --ignore-scripts` |

Source manifest names are distinct from the 25 independently verified public GitHub package versions listed below.

## Verification

The existing [gallery workflow](.github/workflows/gallery.yml) on main uses a pinned Playwright 1.56.0 runtime and its Chromium headless shell. The browser test entry point is `tools/verify-all.cjs`, which runs both standalone and gallery suites. Run it from the repository root with Playwright available. The runtime setup below mirrors the checked-in workflow while keeping the dependency outside the project:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The first two lines need network access for the development tooling if it is not already installed. Do not describe them as offline dependencies of the UI. The final archive checks use an isolated npm cache and offline pack/install operations. No registry publication is performed by this script.

To isolate a component during development, use the existing `TEST_ONLY` selector only with the component suite:

```sh
TEST_ONLY=memory-constellation,invitation-rsvp \
  PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/test-components.cjs
```

Do not set `TEST_ONLY` for the final full regression. The standalone suite iterates all 25 chapters at 930, 390 and 320 px widths, with reduced motion enabled at 320. It decodes the illustration, checks horizontal overflow, executes actual described interactions, validates export content where used and rejects page errors. It can produce temporary screenshots under `/tmp`. The gallery suite runs the same widths, checks all 25 cards, image decode, filtering, live preview switching, the embedded RSVP and memory interactions, iframe height adjustment and browser/response errors.

The packaging script tests the root manifest and each independent component archive, installing each into its own temporary consumer directory without a lock file or scripts. It checks essential component sources and expected illustrated assets. The Pages workflow then builds `_site` from the umbrella manifest file list, verifies exactly 26 HTML entry pages and 26 WebP files, uploads an artifact and deploys only after verification on main. A pull request does not deploy.

These checks are a practical regression baseline, not evidence of complete browser, assistive-technology, dependency-advisory or security coverage. The historical CodeQL Setup result, including its failed JavaScript/TypeScript analysis job, is separate from local pack/install checks; at the audited baseline the checked-in workflow was not a dedicated online advisory or public package publish workflow. New hosted checks require independent observed evidence.

## Accessibility and responsible examples

Native UI controls, descriptive alt text, visible focus, a textual result and a tested small layout are useful starting points. The source includes a reduced-motion mode in the browser contract. Test one meaningful keyboard sequence at the component entry point: TAB to the control, operate it with its native keyboard behavior and verify the result and subsequent focus. Where a custom visual motif accompanies an input, confirm its outcome can also be understood through displayed text.

Do not advertise whole-site accessibility conformance, clinical accuracy, or compatibility with all assistive technologies. The current tests are an automated Chromium baseline and do not substitute for human review. Report barriers that prevent a person from using the control, especially lost keyboard focus, inaccessible icon-only labels, content overflow, a result that depends entirely on color, or a motion-sensitive interaction that cannot be used comfortably.

Respect the source's fictional character representation. Avoid using disability as decoration or assuming that a particular user prefers a certain interaction. Meaningful interaction descriptions and keyboard behavior matter as much as illustrated aesthetics.

## Security and data boundaries

Keep examples fictional. The UI is delivered as static source and uses local browser state; it is not a service for sending mail, managing real attendance, storing official records or exchanging sensitive data. A download or copied CSS/text value is a browser-side operation. Review files before importing them into a real application and avoid giving this demonstration real credentials, personal records or privileged access.

The repository's root license applies to original code only. Existing local packages include illustrative content; no registry distribution rights are granted merely by generating an archive. See [SECURITY.md](SECURITY.md) for responsible vulnerability reporting and [LICENSE](LICENSE) for the actual licensing text.

## Distribution status

The reviewed predecessor sidebar reported no releases or packages and source manifest version 0.1.0 is not actual package availability. At the historical source audit baseline 1bc455e7509baf075df9ff353b51acbba36c6608 no release was observed. The independently verified new release records are below. Original source manifests retain identity/version and private guard against accidental publication. Their existing art-bearing local archive verification is separate from strict code-only archive scope.

The verified strict GitHub v0.1.0 archive includes 24 eligible original generic JS/CSS controls plus umbrella. Memory Constellation is held entirely source-only due to fixed CSS WebP portrait sprites and named character runtime. Invitation RSVP and Club Badges generic scripts read host-selected names and categories; named original HTML/fixtures stay source-only and new consumer fixtures use neutral synthetic inputs. Club Badges and Study Blocks have existing Music text categories only; no audio or music added. All 25 source pages and 26 illustrations remain intact.

Verified GitHub identities follow @brajesh31-dev/loveunseen-<slug>@0.1.0 and umbrella @brajesh31-dev/love-unseen-fan-ui@0.1.0. 25 verified archive identities per destination/scope form, across GitHub organization, personal npm and organization npm =>75 verified offline variants. Public npm staging deferred. See [Package inventory](docs/PACKAGES.md).

Strict payload exact audited JS/CSS and approved code-focused documents/license/necessary metadata only. No HTML, source artwork, neutral replacement SVG, examples, named franchise data beyond required identity, media/audio, new source-side type declarations or tooling. Strict archive requires compatible isolated native host document and independently cleared presentation. Once a real verified archive exists, install actual tarball offline:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Original source HTML/art may be separate authorized local test fixture, never archive content. Require actual installed JS/CSS response URLs and byte equality for individual/umbrella, no source runtime fallback. Verify source, strict archive, installed browser, Pages/security and actual external release/package result independently. Do not claim registry availability, publication or current scan status from local checks.

## Developer and governance guides

| Guide | Use |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) and [Installation](docs/INSTALLATION.md) | Independent document models and consumer markup |
| [Package inventory](docs/PACKAGES.md) and [Release](docs/RELEASE.md) | Exact scope, allowlist and separately verified artifacts |
| [Testing](docs/TESTING.md) and [Accessibility](docs/ACCESSIBILITY.md) | Baseline native checks, expanded regression and installed provenance |
| [Privacy](PRIVACY.md) and [Security](SECURITY.md) | Synthetic data, local-only behavior, private reporting |
| [Notice](NOTICE.md), [Design](DESIGN.md), [License](LICENSE) | Original art/source rights and visual boundaries |
| [Support](SUPPORT.md), [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Reproduce genuine issues and verify exact results |

## Troubleshooting

- **Gallery cards or styles do not load:** serve the repository root with the loopback HTTP server, inspect the browser console and verify the relative `gallery.js` and `gallery.css` paths.
- **Standalone art is missing:** keep the matching component assets folder with the HTML, CSS and JS and check that the expected WebP file exists. Do not replace it with franchise art from an unverified source.
- **Preview looks unchanged:** verify the selected gallery chapter and the standalone link, then interact with its actual control. Read the visible result rather than the illustration alone.
- **The browser test cannot locate Playwright/Chromium:** use the isolated development install described above and export the exact Playwright module path. The UI itself does not need Playwright.
- **A package install tries to connect to a registry:** stop it, verify the path points to a generated local archive and use offline and ignore-scripts flags. Do not add a token or substitute a published package by guess.
- **An automated assertion fails:** record the chapter slug, viewport, steps and actual result. Fix the underlying issue rather than removing the assertion or claiming success for an untested revision.

## Contributing and rights

Read [CONTRIBUTING.md](CONTRIBUTING.md), [DESIGN.md](DESIGN.md), [SECURITY.md](SECURITY.md) and [LICENSE](LICENSE). Contributions should solve a specific problem, preserve fictional/local-only examples, and include evidence of actual interaction behavior. Keep original source and illustrated asset rights distinct. The existing license explicitly excludes fan illustrations, franchise IP and trademark rights from the MIT grant. Use only original software and material for which the necessary rights exist.

This independent fan project is neither affiliated with nor endorsed by the underlying anime rights holders. The source's original theme and artwork should not be confused with an official production or a license to redistribute illustrated material.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments. Fifty public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded HTTP 200.

    npm install @brajesh31-dev/love-unseen-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

## Download the verified code-only release without registry sign-in

[Umbrella v0.1.0 exact release](https://github.com/brajesh31-dev/love-unseen-fan-ui/releases/tag/v0.1.0) · [Border Proof v0.1.0 exact release](https://github.com/brajesh31-dev/love-unseen-fan-ui/releases/tag/border-proof-v0.1.0). Both public archive downloads were freshly fetched without authentication, checksum verified and installed offline in isolated consumer directories. See [download and install commands](docs/INSTALLATION.md#download-a-verified-release-archive-without-registry-sign-in). GitHub Packages requires registry authentication; public npm remains deferred.
