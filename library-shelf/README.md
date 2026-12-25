# Library Shelf

Filter fictional campus library books by category and toggle their local reading status.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Library Shelf campus scene](assets/library-shelf.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Reading state and DOM contract](#reading-state-and-dom-contract)
- [Worked filtering and reading-status sequence](#worked-filtering-and-reading-status-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Library Shelf is a miniature fictional campus reading list. Four predetermined sample titles are displayed as paper cards alongside their categories. A category select filters the cards, and the Show unread only checkbox optionally excludes any record that has already been marked read. Each card has a native button to toggle its reading status. The summary shows how many of the four total titles are currently marked read, regardless of filtering.

The fresh page starts with category All, the unread-only box unchecked, four visible cards and `0/4 READ`. The titles and categories are the source's fictional data:

| Title | Category |
| --- | --- |
| Blue Night | Art |
| Paper Moon | Fiction |
| Rose Letters | Poetry |
| Sky Prints | Art |

No actual book contents, borrowing account, checkout counter, date or real library catalog are involved. Mark read and Mark unread are local toggles, not communications with a library or a statement about an actual user's reading activity. The static titles are examples, and the project does not supply book files, ISBN search, or external text.

Filtering is a presentation operation. Selecting a category does not remove records or change reading status. Checking Show unread only combines with the selected category: a card must match the category (or All) and also be unread. The summary remains global rather than showing only the filtered read count. This distinction is particularly important when all visible titles have been hidden.

## Reading state and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#genre` | select | All, Art, Fiction, Poetry |
| `#unread` | checkbox | Initially unchecked, filters completed titles when checked |
| `#books` | card container | Rebuilt with passing records and toggle buttons |
| `#summary` | text strip | Distinct read count of all four titles |
| `#status` | status paragraph | Present but unused |

The model is an ordered array of title/category pairs together with a Set of read indices. The initial Set is empty. For every render, the script clears the card container and iterates the fixed array. A record is omitted if its category does not match the selected category and the category is not All; independently, it is omitted if the unread-only checkbox is checked and that index is already in the read Set.

For a visible record, the script creates a paper card with a strong title/category text and a native button. A title not in the Set gets the label Mark read followed by its name. A title already in the Set gets Mark unread followed by its name. Activation adds or removes the current record index, and redraws. The record identity remains its array index rather than its position in the filtered list. This maintains the correct reading status when a filter hides earlier records.

The summary uses the size of the Set and literal denominator four. It does not derive its value from the number of rendered cards, because the same read index remains in the model even when hidden. There is no arbitrary list-loading API, status history, saved bookmark or operation to add/remove books.

## Worked filtering and reading-status sequence

Begin on All with all four cards. Select Art; the visible titles are Blue Night and Sky Prints. Activate Mark read Blue Night. The button for that card changes to Mark unread Blue Night and the summary reads `1/4 READ`. Both Art cards remain visible while the unread-only option is unchecked.

Check Show unread only. Blue Night disappears, leaving Sky Prints as the sole visible Art card, but the summary still reads 1/4 READ. Mark read Sky Prints. With unread-only plus Art still selected, the card container is empty and the summary becomes 2/4 READ. The empty view is not proof that there are no other titles or that every library book has been read.

Set the category to All, while keeping unread-only checked. Paper Moon and Rose Letters appear; both previously marked Art titles remain hidden. Uncheck unread-only: all four cards return. Choose Mark unread Blue Night, restoring it to unread; the summary falls to 1/4 READ and the button changes back to Mark read Blue Night. If you check unread-only again, Blue Night, Paper Moon and Rose Letters are visible, while Sky Prints remains hidden.

Under the provided dataset the read Set size ranges from zero to four. Toggle an already read title back to unread to reduce the count rather than incrementing on every click. Reload clears the Set; there is no persistent saved library or separate reset-all button.

## Keyboard and presentation

The category select and checkbox have native input semantics and readable visible labels. The generated reading status controls are ordinary buttons with titles in their accessible names. A keyboard user can navigate to the relevant card and activate its control, but the grid and all buttons are replaced during each draw. The code does not explicitly restore focus to the new node after a status change or move focus to a neighboring item when unread-only causes that card to disappear.

This focus behavior is a potential accessibility improvement area. The summary is visible text, not an explicit live region, and the separate status paragraph is unused. Do not promise automatic screen-reader announcement of a changed count or filtered result. The card text and changed button label provide state information without depending solely on color.

The common CSS supplies paper card spacing, visible focus and responsive stacking below 660 pixels. Reduced-motion media rules disable decorative transitions. There is no special animation for a book being read, and the component does not physically simulate a bookshelf.

## Limits and review checklist

- Verify initial four unique records, category-only filtering, unread-only plus category combination, marking read and unread, invisible read records still counted, empty filtered view and restoration of All.
- Preserve identity by original array index and the global denominator; never count visible cards as read status.
- The existing browser case selects Art, checks two cards, marks Blue Night read, checks unread-only and verifies one visible card. The global summary, empty-view and toggle-back scenarios are additional review examples rather than all existing hosted assertions.
- No actual borrowing, editable books, sync, checkout dates, search field, storage, export or external data is provided. Do not use real private reading histories.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/library-shelf/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`library-shelf.css`](library-shelf.css) defines the scene and responsive controls, [`library-shelf.js`](library-shelf.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/library-shelf.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/library-shelf/` and stop the development server when finished. In the published gallery, select Library Shelf and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-library-shelf`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/library-shelf" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-library-shelf/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=library-shelf PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
