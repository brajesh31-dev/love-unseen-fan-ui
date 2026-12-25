# Cafe Seating

Allocate parties to sample cafe tables with seat capacity checks and release reservations.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Cafe Seating campus scene](assets/cafe-seating.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Capacity model and DOM contract](#capacity-model-and-dom-contract)
- [Worked reservation and release sequence](#worked-reservation-and-release-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Cafe Seating is a small fictional capacity-check exercise framed as a campus cafe. Three fixed table cards show how many seats a fictional party holds out of the table's capacity. The controls select one table and enter a party size, then explicitly record a local reservation. The word reservation only denotes an in-memory example state: the component does not contact a business, check real availability, reserve a venue, charge a card or issue an actual confirmation.

The default table selection is Window with capacity2, and the initial party size is2. All three tables start empty: Window · 0/2, Corner · 0/4, Terrace · 0/3. The summary reads `0 SEATS HELD`. Selecting Reserve locally records the party if it fits and the selected table is empty. The status becomes Local reservation noted. Reserve again for an occupied table and the attempt is rejected, even if some seats at that table are unused. A party is exclusive to its chosen table; the model does not share remaining seats among separate parties.

The three cards include Release buttons even when a table is already empty. Activating one sets that table's occupancy to zero and redraws the panel, without changing other tables. No waitlist or automatic alternative table is offered.

## Capacity model and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#table` | select | 0 Window2 seats, 1 Corner4 seats, 2 Terrace3 seats |
| `#size` | number input | Min1, max4, default2, default integral native step |
| `#book` | button | Checks numeric integer, bounds, occupancy; records valid party |
| `#tables` | card container | Three rendered cards and individual release buttons |
| `#summary` | text strip | Sum of held seats in all tables |
| `#status` | status paragraph | Local success or rejection message |

The internal capacity array is [2,4,3] and the corresponding occupancy array starts as [0,0,0]. The selected table is read as a numeric index and party size as a number. The Reserve locally handler rejects a size which is not an integer, less than1, larger than the selected table's capacity, or any table which already has a held party. Rejected attempts set the text Table cannot fit reservation without mutating the occupancy arrays. Successful attempts assign the chosen number of held seats to the specific array index, redraw and set Local reservation noted.

This explicit JavaScript validation is important because the number input's min and max attributes are native hints rather than a full submission validator for the standalone button. Empty string converts to zero and is rejected; fractions, negatives, and sizes larger than capacity are also rejected. The table options provide the legitimate indices; there is no exported programmatic API for arbitrary table identifiers or capacity values.

Render iterates table occupancy in its fixed order and recreates a card with text Table name · held/capacity followed by a button whose text is Release and a zero-based index (Release 0, Release 1, Release 2). The release callback sets that occupancy to zero and redraws. It does not write a new status message, so the last reservation or rejection text can remain visible even after a release. Treat the actual occupancy and total as the source of truth for releases rather than assuming the old status message describes the latest action.

## Worked reservation and release sequence

On the default Window/size2 values, choose Reserve locally. Window · 2/2 appears, the total becomes `2 SEATS HELD`, and status reads Local reservation noted. Keeping the Window selected, change the size to1 and reserve again. The table is already occupied; the status becomes Table cannot fit reservation and the total remains2. This is a rejection of a second party, not a replacement or automatic increment.

Choose Corner and size4. Record it: Corner · 4/4 and total6. Choose Terrace and size4; this exceeds Terrace capacity3, so the total remains6. Change size to3 and try again; Terrace · 3/3 appears and the total becomes9, the maximum available seats across these fixed tables. Choose Release 0 to clear Window and expect Window · 0/2, total7; Corner and Terrace remain held. The status can still read the last Local reservation noted. This does not mean a new reservation occurred.

Select Window again; try empty, zero, negative, fractional 1.5 or size3. Each should be rejected without changing total7 because Window capacity is2. Change the size to1 and reserve: the total rises to8. Release Window and it returns to7. Releasing the same empty table again does not make its occupancy negative. You can then release Corner/Terrace individually to zero. Reload also starts from all-zero occupancy, but no real reservation is canceled because the model has no external data or booking.

## Keyboard and presentation

The table select and party-size input use enclosing labels, and Reserve locally is a native button. Navigate with Tab and activate using normal native keyboard interaction. The generated Release buttons are native, identified by zero-based numeric index rather than the table name. The corresponding visible table card provides context, but a future accessibility improvement might make that button label more descriptive. There are no custom keyboard shortcuts.

Release and successful reservation redraw all card nodes. A Release button therefore removes its own focused node, and the implementation does not explicitly restore focus to its replacement or another table. Invalid reservation attempts do not redraw cards. The status element has a status role and is updated on booking attempts; it is not updated for releases. The separate total is not explicitly a live region, so test actual announcements and keyboard focus before claiming inclusive release behavior.

The paper cards and surrounding illustrated work area are not a live seating map. The common CSS provides focus styling, responsive stacked layout below 660 pixels, and reduced-motion support. Capacity is communicated by text rather than a colored floor plan.

## Limits and review checklist

- Verify empty state, valid reservation, occupied-table rejection, capacity-specific rejection, integer-only size, independent table totals, individual release and idempotent empty release.
- Distinguish the last booking status from current occupancy. Test focus after release and button labels; do not claim automatic focus restoration or an announcement that the code does not provide.
- Existing browser fixture reserves default Window2, checks total2, tries size4 and checks rejection, releases Window and checks total0. Additional invalid sizes, all-table capacity, partial-party occupancy/release examples are review cases rather than all current hosted assertions.
- No real table inventory, reservations, time/date selection, guest names, contact data, accounts, payment, waitlist, or network integration exists. Never use this local UI as a real-world reservation service.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/cafe-seating/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`cafe-seating.css`](cafe-seating.css) defines the scene and responsive controls, [`cafe-seating.js`](cafe-seating.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/cafe-seating.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/cafe-seating/` and stop the development server when finished. In the published gallery, select Cafe Seating and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-cafe-seating`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/cafe-seating" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-cafe-seating/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=cafe-seating PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
