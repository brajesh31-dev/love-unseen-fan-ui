# Envelope Index

File sample memories into envelope categories then filter or delete individual slips.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Envelope Index correspondence scene](assets/envelope-index.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [State and DOM contract](#state-and-dom-contract)
- [Worked filter and deletion example](#worked-filter-and-deletion-example)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Envelope Index models a fictional paper filing drawer with three predetermined categories: Campus, Friends and Night sky. Instead of acting as a file manager or messaging inbox, it stores short invented titles in memory for the current demonstration. A visible card consists of the slip title and folder name followed by a delete action. The controls consist of a text title, folder choice, File slip button and independent View select.

The initial title is Campus cafe, the selected folder is Campus, the View is All, and no slips have been stored yet. The summary is `0 SLIPS`. Choosing File slip creates one new record from the current title and folder. The view changes only what you see: switching to Friends hides other records, while selecting All reveals them again. Changing the Folder select changes where the next slip will be filed, not where an existing slip is stored or which slips are visible.

Delete is tied to the individual record from which its button was rendered. Deleting a visible slip removes that entry from the underlying model and rebuilds the displayed list; the operation is not a temporary filter. There is no confirmation dialog, undo button or trash folder in the current implementation.

## State and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#title` | text input | Default Campus cafe, native maximum length 40 |
| `#folder` | select | Campus, Friends or Night sky |
| `#add` | button | Trim title, add nonempty record and redraw |
| `#view` | select | All or a single folder filter |
| `#envelopes` | card container | Visible record cards in insertion order |
| `#summary` | text output | Number of rendered, currently visible slips |
| `#status` | status paragraph | Present but not written by script |

The internal model starts as an empty array. A file operation trims the text and pushes a record containing title and chosen folder only when the trimmed text is nonempty. It does not clear the input, assign a durable identifier or prevent duplicate titles. The HTML title length limit constrains ordinary native entry, not arbitrary programmatic assignment. The draw function captures each record's original index using iteration over the underlying array; it skips records that do not match the selected filter, then creates cards for the remaining entries. This means deleting one visible item correctly removes the underlying record even when unrelated items appear before it in the array.

The card contents are assigned via textContent. Each rendered Delete button is labeled with the title, such as Delete Tea time. The model mutation uses splice with the render-time index; draw replaces the old card nodes and their event handlers on each change. The visible summary is computed from the rendered container child count rather than all stored records. A zero count while filtering does not prove that the underlying array is empty. No file paths, disk folders, upload, export or external contact data are involved.

## Worked filter and deletion example

File the default Campus cafe. Expect a Campus cafe · Campus card and `1 SLIPS`. Change the folder to Friends, enter Tea time and choose File slip. With All selected, both cards appear and the summary reads `2 SLIPS`. Change View to Friends. Only Tea time · Friends remains on screen and the summary says `1 SLIPS`.

Choose Delete Tea time in that filtered view: the summary becomes `0 SLIPS`. Change View back to All. The Campus cafe · Campus card still exists, which demonstrates that filtered deletion was applied to the intended original record. Changing the view again does not recreate the deleted slip. File an entry into Night sky while View remains Friends and observe that the new entry can be hidden immediately; choose All to see it. This is an insertion followed by a filter, not a failed filing action.

Enter only spaces in Title and choose File slip. Nothing is appended, because the trimmed title is empty; the current display is refreshed, but no status error or message is assigned. Enter a fictional title containing angle brackets such as <slip>. The card title is visible as literal text. File it twice in the same folder: two separate records are allowed and the label of their Delete buttons can be identical. Choose one specific visible button; one matching entry is removed and the other remains. Identical labels are a real ambiguity for users and automated selectors when titles repeat, so avoid declaring title uniqueness or a guaranteed ability to target a duplicate by name alone.

## Keyboard and presentation

The native form elements have enclosing text labels and visible focus outlines. Tab reaches the title, folder, File slip and view controls in normal order. The generated Delete buttons appear within the rendered cards before the controls in document order, so a user may need to navigate back to the result region after filing a slip. Native buttons support Enter/Space activation. Layout is a paper card grid, not draggable envelopes, and the view control uses native select interaction.

Filing, filtering and deleting redraw the generated card nodes. When a Delete button removes its own node, the implementation does not explicitly move focus to a neighboring card or return it to the controls. This focus behavior is an accessibility improvement opportunity, not a documented guarantee. The status paragraph is present but unused and the visible count is not an explicit live region. The shared focus styles, small viewport one-column layout and reduced-motion rule support a readable scene but do not substitute for assistive technology testing.

## Limits and review checklist

- Test default empty view, title trimming, all three folders, filing while a different view is selected, filtered deletion and restoration of All.
- Check the visible summary against the number of cards, not the hidden records. The current wording is SLIPS even for one record; no singular formatter is provided.
- The array admits duplicate titles and labels; do not add assumptions about identity, category sorting or an edit/undo operation that the code does not implement.
- Current browser fixture files Campus cafe, files Tea time in Friends, filters Friends, checks one slip and deletes Tea time to check zero. Other examples are additional source-specific review scenarios.
- Use only fictional slip names and no real files or confidential correspondence. Reload resets the local array; there is no persistent inbox or disk folder.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/envelope-index/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`envelope-index.css`](envelope-index.css) defines the scene and responsive controls, [`envelope-index.js`](envelope-index.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/envelope-index.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/envelope-index/` and stop the development server when finished. In the published gallery, select Envelope Index and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-envelope-index`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/envelope-index" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-envelope-index/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=envelope-index PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
