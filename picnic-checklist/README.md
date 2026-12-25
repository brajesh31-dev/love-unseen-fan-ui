# Picnic Checklist

Manage sample picnic stationery and hospitality items with editable checklist and progress.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Picnic Checklist paper craft scene](assets/picnic-checklist.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Checklist model and DOM contract](#checklist-model-and-dom-contract)
- [Worked progress and reset sequence](#worked-progress-and-reset-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Picnic Checklist is a local readiness list of fictional hospitality and stationery items. The initial three entries are Tea cups, Paper napkins and Blank notebook, all unchecked. Toggle each native checkbox independently, add a trimmed text item and use Uncheck all to reset completion without deleting the list. The progress strip shows completed items out of current list length and the native progress element reflects those same counts.

The initial New item field is prefilled with Postcards; the text is a draft, not an existing row. Add item creates a new unchecked row only when the trimmed value is nonempty. The field is not cleared after a successful addition. Repeated Add clicks can produce identical names. This is a fictional local list, not a purchase order, booking tool, food safety checklist or event coordination service.

## Checklist model and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#items` | generated labels and checkboxes | One row per item, current array order |
| `#item` | text input maxlength=40, default Postcards | Next item name |
| `#add` | button | Append trimmed nonempty name, unchecked |
| `#reset` | button | Uncheck all existing items without deleting |
| `#progress` | native progress | max=Math.max(1,length), value=completed count |
| `#summary` | text strip | completed/length READY |
| `#status` | status paragraph | Present, not assigned |

The initial model is an array of three objects with an n string and a done boolean. Each draw creates a native label, a checkbox set to the object's current done state, and a span with the item name. These children are appended in array order. Every checkbox onchange writes the browser's checked state to its captured object and calls update only. No full row redraw follows a simple checkbox toggle; its focus can stay on the same element. Adding or reset calls draw, replacing all generated rows and synchronizing them from the array.

The update function filters done entries, sets the progress maximum to the current number of items or at least one, sets its value to the done count, and updates the summary. The normal interface starts with three items and never deletes any, so the maximum is always the actual list length here. The guard avoids a zero maximum if an empty array were ever introduced in a later implementation; it does not imply there is a Clear list feature.

The name is read with trim() and assigned as textContent through the element helper, not interpolated as markup. The browser's normal input control limits user entry to 40 characters. This is not a separate programmatic validation function or a public import API. No uniqueness check, deletion control, text editing of existing rows or count limit is implemented.

## Worked progress and reset sequence

| Action | Items | Completed | Summary |
| --- | --- | --- | --- |
| Fresh document | 3 | 0 | 0/3 READY |
| Check Tea cups | 3 | 1 | 1/3 READY |
| Add default Postcards | 4 | 1 | 1/4 READY |
| Check Postcards | 4 | 2 | 2/4 READY |
| Add a space-only value | 4 | 2 | 2/4 READY |
| Add a trimmed second Postcards | 5 | 2 | 2/5 READY |
| Uncheck all | 5 | 0 | 0/5 READY |

The new entry doesn't replace an existing name or inherit a completion state. The duplicate Postcards is independently checkable, even though both labels read the same. The progress maximum increases to five, while the done value stays two until reset. After Uncheck all, all five rows remain and the progress max stays five. The New item field retains its last draft. Reload is the way to return to the original three rows and prefilled Postcards.

Try an item named `<paper>` literally. Text rendering must show the angle brackets in the label rather than create an HTML node. White-space-only is a no-op after trimming; it produces no row and no error message. If writing a higher-level integration, account for these distinct append results, rather than assume every click increases length.

## Keyboard and presentation

The checkbox and item text are nested in a native label, providing click and keyboard behavior including Space on a focused checkbox. Checkboxes use a fixed local visual size and the label has a larger minimum height. Add and reset are native buttons; pressing Enter in the New item input is not wired to an add action because there is no submission form or custom key handler. Tab to Add item and activate it explicitly.

The ordinary checked change preserves the row element, whereas append and reset replace generated rows with no explicit focus restoration. The static add and reset controls remain mounted. Duplicate names are allowed but can make accessible names ambiguous; distinguish by order or use distinct names where possible. The native progress has value and max but no explicit label in the shipped HTML. The strip is separate ordinary text, not a dedicated live region; the status paragraph remains unused. Test screen-reader experience rather than infer a full announcement behavior.

At narrow widths the layout stacks, labels wrap where the browser allows and the progress meter stays within the panel. Very long unbroken input should be reviewed separately; no special word-breaking rule is attached to the generated span. Reduced-motion CSS disables shared transitions, while checkbox changes and progress values themselves are synchronous.

## Limits and review checklist

- No edit/rename, delete, persistence, undo, reordering, item cap, actual shopping or external reminders.
- Check duplicate entries independently, preserve completed items on add, and keep count and meter synchronized.
- Uncheck all retains every item; it is not a reset-to-default action.
- Existing browser fixture checks Tea cups, adds Postcards and unchecks all, asserting 1/3, 1/4, 0/4 READY. Blank, duplicate and literal label cases are additional source-derived reviews, not claimed existing hosted checks.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/picnic-checklist/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`picnic-checklist.css`](picnic-checklist.css) defines the scene and responsive controls, [`picnic-checklist.js`](picnic-checklist.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/picnic-checklist.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/picnic-checklist/` and stop the development server when finished. In the published gallery, select Picnic Checklist and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-picnic-checklist`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/picnic-checklist" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-picnic-checklist/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=picnic-checklist PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
