# Invitation RSVP

Record invited friends and their local fictional RSVP, with attendance count.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated twilight correspondence scene for Invitation RSVP](assets/invitation-rsvp.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Local data and DOM contract](#local-data-and-dom-contract)
- [Worked example](#worked-example)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

The chapter presents a small fictional invitation ledger on a paper panel, with two ordinary selects and a Record RSVP action. It is not an invitation-sending feature. It does not contact the person named by the select, collect a phone number, or create a real attendance record. The four names are fixed fictional demonstration choices supplied by the HTML: Koharu, Kakeru, Yuuko and Ushio. The possible replies are Yes, Maybe and No.

A fresh page selects the first friend and the first reply, but no record exists until the button is activated. The empty state reads `0 ATTENDING`; it is not a list of four unconfirmed attendees. Record RSVP assigns the chosen reply to the selected friend. A rendered paper card appears for each friend that has been recorded, with the friend and reply separated by a middle dot. Only Yes contributes to the displayed attendance count. Maybe and No are recorded as meaningful replies but count as zero attendance.

Changing a dropdown alone does not update the ledger. The independent action button makes the change explicit. Selecting the same friend again and recording a different reply replaces that friend's entry rather than appending a duplicate. There is no second submit dialog, reservation, external dispatch or event address.

## Local data and DOM contract

| Selector | Native element or output | Purpose |
| --- | --- | --- |
| `#friend` | select | Choose one of the four fixed fictional people |
| `#reply` | select | Choose Yes, Maybe or No |
| `#save` | button | Record or replace the friend reply |
| `#list` | div using card layout | Displays recorded pairs |
| `#summary` | textual strip output | Number of records whose reply equals Yes |
| `#status` | status paragraph | Present in HTML, not updated by this chapter's script |

The script initializes an empty object and uses the selected friend's name as a key. Its draw function iterates the object's key-value entries to create fresh div elements with class `card`. Text is assigned through `textContent`. It computes the summary by filtering the values for exact equality to Yes. Consequently, the card count and attendance count need not match. Replacing an existing value keeps the record keyed to the same person. In normal use, the fixed options determine the allowed choices; no general custom guest input, runtime type system, access control, export format or public state-setting API is supplied.

The summary is rendered immediately after initial setup and each save. There is no click handler on the cards themselves. The unused shared helper declarations do not establish a download feature: this chapter does not wire the download helper to any control. The status paragraph uses a status role, but the implementation never assigns an RSVP message to it. This distinction matters for future accessibility improvements.

## Worked example

Use the initial Koharu/Yes selections and choose Record RSVP. Expect a Koharu · Yes card and `1 ATTENDING`. Change Friend to Kakeru and Reply to Maybe; before recording, the first card and count remain unchanged. Record RSVP. Now there are two cards, Koharu · Yes and Kakeru · Maybe, while the attendance count is still one.

Choose Koharu again, change the reply to No, and record. There are still two cards, with Koharu · No replacing the earlier Yes; the attendance count is zero. Select Yuuko/Yes and save, then Ushio/Yes and save: there are four recorded people and two attending. Re-record Kakeru/Yes and expect three attending without a fifth card. This sequence illustrates counting distinct current replies rather than counting button presses.

The upper bound under the current HTML choices is four recorded people and four Yes replies. The lower bound is zero Yes replies, even when every friend has a recorded response. Refreshing the page starts over with no entries; it is not a destructive operation against a remote record because none exists. There is no independent remove or clear button, and there is no distinction between an explicit reset and reload beyond this ordinary document behavior.

## Keyboard and presentation

The friend and reply selects use native keyboard navigation, accessibility labels provided by their enclosing labels and visible focus outlines from the stylesheet. Tab reaches each select and the Record RSVP button; Enter or Space activates the focused button through native behavior. The script does not move focus into the result cards after recording, because the generated cards are plain div elements and the focused control is not replaced.

The attendance summary and card labels are text, so reading the displayed value does not require interpreting a color-coded badge. However, the summary is not explicitly a live region, and the separate status element remains empty. Do not claim that a screen reader announces each changed count automatically; that needs its own actual testing or improvement. The shared CSS supplies a paper card grid, visible focus, a short hover translation and a one-column layout at widths up to 660 pixels; reduced motion disables transition and animation declarations. Preserve the plain text reply value if the visual style is later changed.

## Limits and review checklist

- Verify the default empty state before the first recorded reply and compare dropdown-only changes against recorded changes.
- Test Yes→No, Maybe→Yes, and repeated records for the same friend without duplicate cards. The count is current Yes replies, not event capacity.
- Keep examples local and fictional. Do not use real guest names, private attendance data, contact information or network calls.
- The existing browser fixture records the default Yes and checks `1 ATTENDING`, changes that same reply to No, records and checks `0 ATTENDING`. The additional worked examples are a review guide, not claims that every listed transition is already in the hosted browser fixture.
- Preserve valid select labels, text output, focus visibility and small viewport behavior. More expressive RSVP controls would be a separate implementation task; this document does not add them.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/invitation-rsvp/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`invitation-rsvp.css`](invitation-rsvp.css) defines the scene and responsive controls, [`invitation-rsvp.js`](invitation-rsvp.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/invitation-rsvp.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/invitation-rsvp/` and stop the development server when finished. In the published gallery, select Invitation RSVP and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-invitation-rsvp`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/invitation-rsvp" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-invitation-rsvp/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=invitation-rsvp PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
