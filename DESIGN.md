# Twilight correspondence journal

Pearl paper, rose pink and navy ink frame a letterpress journal of shared campus memories. The Memory Constellation uses illustrated cards, chronological dated notes, a motif filter, retained keyboard focus and undo. Every chapter includes original illustrated art and its own working local model. Blindness is represented respectfully, characters act independently, and image descriptions and text states accompany visual motifs. Native keyboard controls, reduced-motion styles, visible focus, and 930/390/320 px layouts support varied ways to interact. These are fictional scenes and local samples, not a claim of complete accessibility conformance.

## Contents

- [Visual direction and hierarchy](#visual-direction-and-hierarchy)
- [Color, typography and surfaces](#color-typography-and-surfaces)
- [Gallery behavior and document boundaries](#gallery-behavior-and-document-boundaries)
- [Interaction families and state](#interaction-families-and-state)
- [Keyboard, focus and announcements](#keyboard-focus-and-announcements)
- [Responsive layout and motion](#responsive-layout-and-motion)
- [Illustration, identity and rights](#illustration-identity-and-rights)
- [Verification and review practice](#verification-and-review-practice)
- [Integration and distribution limits](#integration-and-distribution-limits)

## Visual direction and hierarchy

The architecture is a twilight correspondence journal, not a dashboard or an official anime page. Its masthead names the unofficial project; its illustrated hero introduces the fictional setting; its four-letter strip explains the index. The directory occupies the central browsing area, and the selected working chapter is presented below it as a separate live journal. The image, name, short description and working control each have a specific job. The gallery is successful only if a visitor can find a chapter, recognize what it does, operate it and see a meaningful result.

![Existing unofficial twilight journal cover](art/diary-cover.webp)

The gallery cover places the visual emphasis on the shared moment rather than an invented score or abstract product metric. The picture has a descriptive alternative and an explicit unofficial-art caption. The chapter cards display the existing chapter-specific artwork; the action button opens an actual interactive page, not an animation or replacement picture. The standalone link offers the same control without the gallery shell. Do not confuse a visually attractive card with completed interaction design.

The standalone chapter has a repeated, recognizable visual structure: masthead, spread with figure and explanatory title, live model panel, correspondence desk controls and the unofficial rights footer. There is no single common runtime component library driving these documents. The consistency comes from the related CSS, independent identifiers and similar page structure. A design change in one independently shipped stylesheet will not automatically change every other chapter.

The project represents fictional experiences with respect. The story-inspired motifs should never assume a disabled person's desires, circumstances or assistance needs. A descriptive label or texture caption is useful alongside a visual pattern, not a substitute for accessible interaction. Treat these examples as local interface studies, not advice about disability, medical care, relationships or real correspondence.

## Color, typography and surfaces

The current source uses a restrained journal palette. The values below are actual CSS declarations, not an independently maintained token library. Some stylesheet overrides deliberately differ by chapter, so the table describes the principal shell and commonly shared standalone structure, not every rendered element.

| Design role | Current source value | Application |
| --- | --- | --- |
| Main ink / dark hero | `#253453` | Gallery text, masthead and final hero background; common chapter ink |
| Paper page | `#f7f1e9` | Gallery and component main surfaces |
| Outside gallery | `#c9cde0` | Cool margin behind the gallery sheet |
| Outside chapter | `#c5c9dd` | Cool margin behind the standalone sheet |
| Rose accent | `#a44f76` | Journal marker, focus and chapter lettering |
| Selection blue | `#465d93` | Gallery pressed buttons and inward active-card outline |
| Cream surface | `#fffaf6` | Gallery cards and many chapter control surfaces |
| Lilac rule / border | `#ab9dbf`, `#b5a2c6` | Gallery section rules and card frame |
| Dusty layer | `#b9adce` | Gallery card shadow offset 3px 4px |

The gallery's final hero styling is navy with warm off-white heading and pale rose emphasis, not the earlier pale-only rule that appears above it in [gallery.css](gallery.css). Cascade order matters: the final rules set a 0.85:1.15 copy-to-figure desktop layout, 8px corner radius, 14px padding and 16px gap. Georgia is used for the final heading, with a 40–75px clamped desktop size and tight leading. Cards use Georgia headings, sans-serif descriptions and compact monospaced category numbers. The border-left accent appears every fifth card beginning with the first. Active cards use an inward outline in addition to the pressed button treatment. The journal sheet has a subtle repeating horizontal rule in its background.

The chapter pages use a narrower main sheet, up to 1080px, with a cream controls area, a lilac work panel and illustrated spread. The main headings use Georgia via the final typography rule; body and controls use Arial, with small monospaced organizational labels. Shared chapter styles use `box-sizing:border-box`, minimum native input/button heights and visible focus outlines. A component may use its own accent value through its local CSS custom properties. Keep shared intent and that actual component's cascade separate; do not paste the gallery's selector hierarchy into every chapter.

Decorative shadows, doubled rules, narrow typography and the paper effect support the letterpress metaphor. They must not obscure inputs, focus, error text or the changed state. These are literal CSS colors, not a certified contrast palette. A small accent or fixed colored swatch may need a separate contrast assessment. The actual [Lamp Proof](lamp-proof/README.md) is a local sample-ratio exercise and does not evaluate all text, borders or controls.

## Gallery behavior and document boundaries

[index.html](index.html) declares the hero, directory, search field, filter container, count status and iframe host. [gallery.js](gallery.js) holds a fixed catalog of 25 chapter entries. Each entry includes its slug, title, group, description, existing WebP filename and group value used by the filter. At initialization it creates one article per chapter, with a lazy image, numeric/category line, heading, description, native Try chapter button and separate link. The gallery's catalog order is stable.

| Area | Selector | Source contract |
| --- | --- | --- |
| Search | `#search` | Lowercase, trimmed substring across joined catalog fields |
| Categories | `#filters` | Native buttons with exclusive `aria-pressed` |
| Visible tally | `#count` | role=status, visible chapter count and singular/plural text |
| Directory | `#cards` | Persistent generated article nodes, hidden flag per match |
| Preview metadata | `#preview-title`, `#preview-desc`, `#standalone` | Selected chapter title, description and standalone href |
| Working example | `#demo` | Chapter-specific document and descriptive iframe title |

Search and category intersect. Category selection is independent of the input term; choosing All does not clear a typed search string. Filtered cards remain in the DOM and are hidden, so count visible cards rather than all article nodes when testing filtering. The count appends found when either search or group is active. A zero-result search intentionally leaves the existing preview selection intact: filtering does not call the selector or load another chapter.

Pressing a Try chapter button calls the selection function, updates the active attributes on all cards and sets the iframe source to that chapter's `index.html`. It then scrolls the preview into view, makes its heading programmatically focusable and focuses the heading without an additional scroll. This is not a router, tab persistence mechanism or shared application store. Selecting a chapter loads its independent document; transient state cannot be assumed to survive a subsequent selection. The standalone link opens the chapter folder, not an exported widget API.

The fit routine inspects the iframe's same-origin main content. It removes the child main's viewport-sized minimum height, computes its current bounding height, maintains a nominal 450px minimum and accounts for the outer border. Load disconnects the previous resize observer, observes the new child main and fits it; window resize also fits. Errors such as an inaccessible cross-origin document are caught without forcing a height. This is a same-origin gallery integration, not a cross-origin widget resizing protocol.

A standalone chapter uses document-level IDs and an immediately invoked script. It owns local arrays, selection values, event handlers and generated output independently. The verified entry point is the full chapter document with matching CSS, JS and illustration. Repeating its markup twice in one document creates duplicate IDs and cannot be treated as documented multi-instance support. Separate documents are the existing composition boundary.

## Interaction families and state

All twenty-five examples have working controls, but not identical interaction models. The table is a source-derived design map; follow each chapter's detailed guide for its actual selectors, worked sequence, limitations and local example setup.

| Chapter | Interaction and visible response |
| --- | --- |
| [Memory Constellation](memory-constellation/README.md) | Select a motif, pin a dated note, filter and undo; show filtered/all counts, redraw chronological entries |
| [Invitation RSVP](invitation-rsvp/README.md) | Choose a fictional attendee's local reply; attendance derives from current local responses |
| [Meeting Slip](meeting-slip/README.md) | Compare two time windows; show overlap and individual durations, including unavailable rows for cleared endpoints |
| [Conversation Deck](conversation-deck/README.md) | Advance, skip, complete and replay local prompt sequence |
| [Postcard Composer](postcard-composer/README.md) | Live text and formatting preview with local text export |
| [Envelope Index](envelope-index/README.md) | File fictional text slips, filter by category and delete individual entries |
| [Texture Caption](texture-caption/README.md) | Pair a tactile motif with textual description and pattern |
| [Moon Ornament](moon-ornament/README.md) | Update decorative phase/orientation geometry, not astronomical predictions |
| [Constellation Drawing](constellation-drawing/README.md) | Connect decorative star points, undo and clear |
| [Twilight Gradient](twilight-gradient/README.md) | Mix color endpoints and angle, preview and obtain CSS text |
| [Lamp Proof](lamp-proof/README.md) | Adjust local brightness and calculate sample text contrast |
| [Star Garland](star-garland/README.md) | Change motif count and repeating pattern |
| [Postcard Puzzle](postcard-puzzle/README.md) | Move a neighboring tile into the blank, undo and reset a fixed small sliding puzzle |
| [Club Badges](club-badges/README.md) | Assign badges to fictional attendees and count categories |
| [Study Blocks](study-blocks/README.md) | Allocate within a fixed budget of study units |
| [Cafe Seating](cafe-seating/README.md) | Validate sample party/table capacity, release sample reservations |
| [Exhibit Layout](exhibit-layout/README.md) | Move a named station without duplicates; assigning to occupied destination replaces rather than swaps |
| [Library Shelf](library-shelf/README.md) | Combine category and unread filtering, toggle known book state, report global read count |
| [Notebook Layout](notebook-layout/README.md) | Change percentage column width and unitless line spacing for fixed sample paragraphs |
| [Embossed Card](embossed-card/README.md) | Stamp or erase grid cells, undo snapshots including identical stamps |
| [Envelope Fold](envelope-fold/README.md) | Derive centered rectangle and triangular flap from ranges; redraw two SVG shapes |
| [Ribbon Palette](ribbon-palette/README.md) | Append named colors, exchange adjacent entries and undo list snapshots |
| [Sky Tile Mosaic](sky-tile-mosaic/README.md) | Assign/repaint one of 12 tiles, count shades and clear collectively |
| [Border Proof](border-proof/README.md) | Apply browser CSS border shorthand on a fixed stationery sample |
| [Picnic Checklist](picnic-checklist/README.md) | Toggle native checkboxes, append text and reset completion while retaining items |

Memory Constellation ties the illustration to its actual portrait controls. Its CSS uses the existing WebP as a background with four horizontal crop positions; the script sets the position by selected index from 0 to 100 percent. The four native button names combine each motif with its fictional person, and the selected button has pressed state. Pin validates nonempty date and trimmed note, appends an entry, and draws the visible filtered chronology sorted by date. Undo removes the last pinned insertion, not necessarily the final displayed date. Distinguish insertion order from sorted presentation when testing reversibility.

A visual model should always have a verifiable output independent of the picture: counts for a list, valid/invalid state for a window, exact range values for a preview, or the ordered list after a move. Compare both the normal case and boundaries. For example, a Ribbon Palette swap can leave the count unchanged; two identical colors can make a visible no-op that still records a history snapshot. Mosaic repaint changes one shade rather than adding a thirteenth tile; a filled tile does not toggle to empty with the same selected shade. Border Proof's summary omits ink, so actual computed border color must be inspected separately.

There is no generalized undo engine. Embossed Card and Ribbon Palette snapshot local arrays, while Memory Constellation removes the last insertion. Some controls expose no undo at all. Picnic Checklist unchecks all rows while retaining the appended item names; it is not a reset to the original three entries. Do not describe these controls as interchangeable or add arbitrary controls without implementing the corresponding behavior.

## Keyboard, focus and announcements

Native form controls and buttons are preferred in the present design, including select, range, date/time, checkbox and ordinary buttons. Actual state may be expressed through a descriptive button label, `aria-pressed`, textual result or browser-native checked state. Many chapter HTML pages have a status paragraph; some scripts update it for specific messages, and other scripts never assign to it. Do not assume that each changing summary is announced as a live region. The gallery count has role=status in its actual markup.

Use this focus map when inspecting existing interactions:

- Gallery activation transfers focus to the selected preview heading; a search only changes visibility and count.
- Memory Constellation recreates the motif buttons after selection and explicitly focuses the replacement button at the chosen index. Save/undo redraw with no requested portrait focus index; their external controls remain.
- Embossed Card and Sky Tile Mosaic recreate their cells after a stamp/repaint and focus the corresponding replacement cell. Undo or clear has its own behavior and is not a universal replacement-focus handler.
- Ribbon Palette and Exhibit Layout recreate their respective rows/cells and do not explicitly restore the operated dynamic element. A keyboard user may need to recover focus. Library Shelf redraws filtered rows, with the same limitation for its row action.
- Picnic Checklist toggles the captured item object and updates counters without reconstructing the checkbox; adding/resetting redraws the rows. Duplicate names are allowed and can make the accessible names ambiguous. Its native progress meter has no explicit label in the currently shipped markup.

Native browser controls have platform-dependent keyboard behavior. Test with Tab and the documented native activation, and confirm the actual new focused element where the source explicitly restores it. A grid of buttons does not create a custom keyboard grid role or arrow-navigation contract. Because text, focus and color can differ, these guidelines are not a complete conformance audit. Check screen-reader announcement and contrast separately rather than inferring them from the existence of a label. Report a real barrier rather than remove a test to make the interface appear compliant.

## Responsive layout and motion

The gallery main sheet has a 1260px maximum width, with flexible padding, a 3-column card grid outside the 900px breakpoint, two columns at or below 900px, and a single column at or below 520px. At 900px the hero and filter arrangement stack; at 520px the final hero strip uses two columns. Card images are contained within their 9:4 preview area; actual decoded illustrations retain their source. Wrapping card actions and minmax(0,1fr) columns prevent some common narrow-grid overflow problems. These are layout design choices, not proof that arbitrary user data fits.

Standalone pages have a 660px work/spread stacking breakpoint and min-width:0 columns. Memory Constellation changes its four portrait columns to two at 390px or below. The narrow layout may reverse spread text and figure order visually while preserving the native source reading sequence; inspect keyboard and reading order separately. SVGs in the common chapter styles are responsive to available width and have a 360px maximum height. Envelope Fold's coordinates are SVG user units, not physical dimensions. A larger browser border or type width may change text wrapping; use the derived output to validate the operation independently of reflow.

Motion is supplementary. The gallery's Try button scrolls smoothly under ordinary preference and uses an instant scroll when reduced motion is requested. The gallery reduced-motion CSS disables smooth scroll behavior. Many chapter CSS files set a 0.15-second button transform transition and a small -2px hover lift; their reduced-motion rule suppresses transitions and animation. Memory Constellation's actual pin animation is 0.2 seconds ease-out, beginning with -6px vertical translation and 0.6 opacity. The resulting entry remains present regardless of animation. The portrait crop and grouped entries are direct visual state, not a long choreographed timeline. Most other controls update their DOM or style synchronously, without an animation timeline. Do not claim complex parallax, orchestrated gestures or audio that is not implemented.

Review visible hover, keyboard focus, current pressed/selected state and actual output under both ordinary and reduced motion. Keep the operation understandable with motion removed. Do not use simulated grain or color-only decoration to hide an unchanged or inaccessible control. The existing Chromium matrix checks 930, 390 and 320px; it is not a full layout audit at every possible width or after arbitrary user-generated input.

## Illustration, identity and rights

There are 26 tracked WebP files at the reviewed revision: one gallery cover and one existing image per component. No external illustration lookup or network-loaded asset is needed to use the standalone demonstration. Images carry alternative descriptions identifying the fictional fan-inspired chapter, and the gallery card image has a generated chapter-specific alternative. The individual component source contains a relative asset path; the Memory Constellation portrait crop uses its own existing image. The decorative output is generally DOM/SVG/CSS, distinct from its studio illustration. A new scene should be an independent, rights-reviewed original work rather than a copied anime frame, franchise logo or an assumption that generated art has been cleared for commercial redistribution.

Keep source-code licensing and illustration rights distinct. Read the actual [LICENSE](LICENSE) notice: MIT applies to original software, not the fan illustrations, underlying anime IP or third-party material. This unofficial project does not imply endorsement. The existing illustrative assets are part of the source gallery and local illustrated archives; no permission to distribute these under MIT follows from the local archive verifier or the presence of a package manifest. Treat artworks as separate payloads during review.

Use descriptive alternatives appropriate to the scene and distinguish a visual decorative pattern from an interactive result. If a caption describes what the image conveys, do not promise that it reports every dynamic state. The separate live model, counters and native input states are the relevant evidence. Avoid real private names, actual invitations, schedules, addresses or messages in fictional demonstration data.

## Verification and review practice

The current reviewed revision is [1360224](https://github.com/brajesh31-dev/love-unseen-fan-ui/commit/1360224b9d9194ca09693c3c584367e2d1bde8d1). Its exact-head [Pages run](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions/runs/51805788278) completed verify and deploy successfully; the [automatic CodeQL run](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions/runs/51805787465) succeeded for both JavaScript/TypeScript and GitHub Actions. The repository's signed-in main scanning view showed zero open and one previously closed alert after those results. These are dated-by-revision observations, not a claim future heads or all vulnerability classes are clean.

| Verification program | Existing scope |
| --- | --- |
| [Standalone browser cases](tools/test-components.cjs) | 25 chapters at 930/390/320px, reduced motion at 320; existing image decode, pre-action horizontal overflow, actual interaction and page error checks |
| [Gallery browser cases](tools/test-gallery.cjs) | Three widths, 25 cards, images decode, filter/search, live iframe selection, RSVP and Memory interactions, frame fit and response/page errors |
| [Combined runner](tools/verify-all.cjs) | Runs both suites and fails if either fails |
| [Offline archive verifier](tools/verify-pack.sh) | One umbrella and 25 per-chapter source archive packs/installs in isolated temporary directories |
| [SEO verifier](tools/verify-seo.cjs) | Checks source and assembled Pages artifact metadata, sitemap and robots integrity |
| [Pages workflow](.github/workflows/gallery.yml) | Existing pinned Playwright1.56 test runtime, offline package checks, artifact assembly, 26 entry HTML/26 WebP and SEO gates before deployment on main |

The five paper-craft fixture extensions at this revision add concrete verification: Envelope Fold four representative range pairs with exact rectangle and path; Ribbon Palette duplicate-color reorder and undo exhaustion; Mosaic repaint, keyboard replacement focus, all 12 cells and clear; Border Proof normalized computed ink and width/style boundaries; Picnic Checklist blank no-op, independent duplicate entries, literal angle-bracket text, reflected progress and retained rows on reset. All run within the same three-viewport browser loop. These are not an assertion that every chapter has all boundary conditions tested.

From a source checkout, the [project guide](README.md) describes local loopback serving, focused Playwright execution and local pack verification. A focused test of this last group can use the existing comma-separated `TEST_ONLY` selector with Playwright already installed in an isolated development runtime:

```sh
TEST_ONLY=envelope-fold,ribbon-palette,sky-tile-mosaic,border-proof,picnic-checklist \
  PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/test-components.cjs
```

Use the documented browser install procedure; network may be required for development tooling. Remove TEST_ONLY for full regression. No new scripts or dependencies are required by this design guide. A local Chromium launch unavailable due to environment is not a passing browser test; report exact hosted and local evidence separately.

When reviewing a design change, start with the full working document rather than a screenshot. Check current native values and derived state, the exact limits, actual focus, visible text, meaningful motion and image decode. Check both a normal and a narrow viewport; do not claim cross-browser behavior, all post-interaction overflow, screen-reader interoperability or WCAG conformance from the existing baseline. Verify source artifacts and actual deployment separately. See [CONTRIBUTING.md](CONTRIBUTING.md), [SUPPORT.md](SUPPORT.md) and [SECURITY.md](SECURITY.md) for contribution, support and confidential security-reporting guidance.

## Integration and distribution limits

The current build-free gallery is published at [the project Pages URL](https://brajesh31-dev.github.io/love-unseen-fan-ui/). Each separate directory can be served by a loopback static server. The umbrella [package.json](package.json) is version 0.1.0, includes its cover and component directories and supplies the existing workflow's gallery assembly file list. Each component manifest includes its own HTML, CSS, JS, README, LICENSE and assets. A local offline install tests those source archives, including illustrative material; it is not a verified registry version or code-only distribution.

No public release or GitHub package existed at the reviewed revision. The source contains the Pages workflow, not a code-only publication workflow. Do not add a publish command, registry token or change the current manifests on the assumption that illustration rights are cleared. A separate reviewed code-only package would require a distinct, verified asset exclusion and an actual usable entry point without relying on omitted illustrations. The existing archive and Pages gate explicitly expects the WebPs; blindly removing them from the existing umbrella would break deployment verification. Keep artwork and code distribution as separate engineering and rights decisions.

The present implementation is independent static pages, not native custom elements with configurable properties, documented events, slots, parts or typed public APIs. New architecture would require its own source, interaction, instance isolation and cleanup tests, not a stronger adjective in a design document. No service, database, external communication, account or persistence is implemented. The project remains a collection of original unofficial interface studies whose visible behavior is the primary design contract.

## Local behavior and strict consumer

Keep navy/rose/pearl visual hierarchy and actual text/readouts alongside decorative state. The source Memory Constellation hero sprite and named motif values couple its artwork to runtime; preserve it in original illustrated source and hold it entirely in proposed strict code-only archives. Other generic controls manipulate local model counts, native inputs and CSS/SVG, not actual personal records or physical material. Twilight Gradient readout is CSS text for manual inspection; Study Blocks reports OVER as a valid entered state; Sky Tile Mosaic paints selected shade and refocuses regenerated tile, not toggle.

The original root/gallery SEO and source-relative assets stay separate from strict archive manifests. Consumer-supplied native markup and labels need independent keyboard/contrast/zoom/motion review. New strict candidate has no complete HTML, source/neutral art, examples or new declarations. No real communication, booking, records, audio or music. Music appears only as text category. See [Accessibility](docs/ACCESSIBILITY.md).
