# Postcard Composer

Compose a fictional postcard with live text, formatting and local text export.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing twilight correspondence illustration from the standalone Postcard Composer example](assets/postcard-composer.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Live model and DOM contract](#live-model-and-dom-contract)
- [Worked text and download example](#worked-text-and-download-example)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Postcard Composer gives a fictional note a visible paper preview without turning the example into a messaging service. The work panel contains a postcard heading for the recipient, a paragraph for the message and a short character-count summary. The controls let the reader change the recipient, edit a multiline text message, choose one of three paper shades and explicitly download a plain-text copy.

The default recipient is Dear friend, with message Meet at the campus cafe. and Pearl paper. The message contains 24 JavaScript string code units, so the strip reads `24 CHARS`. The recipient text and message are live: entering changes in either field updates the paper preview without a separate save. The count measures the message only; changing the recipient or shade does not alter it.

The shade names are an ordinary native select: Pearl uses `#fffaf6`, Rose `#f3dce7`, and Sky `#dce5f6`. The selection assigns the background property of the existing preview, not a new image or a persistent document theme. The rest of the paper scene keeps its shared layout and illustration. The format operation concerns the displayed background and preserved line breaks; there are no font-size, typography, rich text or markup formatting controls in this implementation.

Download text is a local action that asks the browser to save plain text. It does not email, print, publish or send an invitation to the named recipient.

## Live model and DOM contract

| Selector | Native element or output | Behavior |
| --- | --- | --- |
| `#recipient` | text input | Default Dear friend; native maximum length 40 |
| `#message` | textarea | Default Meet at the campus cafe.; native maximum length 300 |
| `#shade` | select | Three finite CSS background values |
| `#postcard` | paper preview div | Selected background style |
| `#to` | heading within preview | Recipient as text |
| `#body` | preview paragraph | Message as text, with CSS line breaks preserved |
| `#summary` | strip text output | Message string length followed by CHARS |
| `#export` | button | Downloads postcard.txt as text/plain |
| `#status` | status paragraph | Present in markup, not updated by the current script |

The implementation does not keep a second editable data object. The input controls themselves are the model. All input, textarea and select controls attach the same input handler, which reads current values and redraws the preview. It assigns heading and body via textContent, the shade via the background style, and the count from the message's JavaScript length. The textarea maximum length is imposed by the browser on normal user input, not by a server or independent schema; programmatic modification of the DOM is outside the ordinary interface.

Line breaks within the message are visible because the body has `white-space: pre-wrap`. Angle brackets and markup-like strings are displayed literally, not parsed as HTML by the current draw function. UTF-16 string length counts code units rather than multilingual grapheme clusters, so some combined characters or emoji can contribute more than one unit. Do not promise a human-language character counter or a word count.

## Worked text and download example

Start on the fresh default document. Enter the fictional text Hello moon in Message. The preview body changes to Hello moon and the summary reads `10 CHARS`. Select Rose. The postcard background becomes the inline Rose shade and the content/count stay unchanged. Change the recipient to Paper friend; the heading changes and the summary is still ten.

Next type a two-line fictional message:

```text
Line 1
Line 2
```

The paper body keeps both lines, and the count becomes `13 CHARS`, including the line break. Select Sky if desired. Choose Download text only after verifying the text shown on screen. The suggested filename is postcard.txt. The file contains the recipient, one newline separator, and the message:

```text
Paper friend
Line 1
Line 2
```

For a supplied string the shared helper does not append an extra final newline of its own. The paper shade is not serialized in the file, nor is the artwork or layout. The helper constructs a text/plain Blob, creates a browser object URL, temporarily appends and clicks an anchor, removes it and schedules object URL revocation after one second. Browser download dialogs and destination choices vary. The interface itself does not confirm that a user has saved the file, and the status paragraph is not used to report download success.

A blank message is permitted: the preview paragraph becomes empty, the count is zero, and the local export still consists of the current recipient followed by the newline separator. The script does not require an address or a nonempty message.

## Keyboard and presentation

Use Tab between the labeled recipient, message, shade and Download text controls. The native textarea accepts line breaks and standard text editing. The select supports browser-native keyboard selection, and the button supports ordinary keyboard activation. Download is an actual action; do not accidentally trigger it when merely testing focus. Never use the recipient field for a real address or contact record.

There is no explicitly managed custom focus movement or live-region announcement for preview updates. The text remains visible and selectable; the separate status paragraph is marked as a status region but is unused. A future accessibility assessment should test actual announcement and keyboard behavior rather than infer support from that markup. The CSS preserves visible focus, ordinary paper contrast/layout, stacked content at widths up to 660 pixels and a reduced-motion rule disabling transitions. The shade changes are immediate rather than animated scene choreography.

## Limits and review checklist

- Test live heading and multiline body editing, all three paper backgrounds, message-only length, blank state and literal markup-like input. Compare the preview value against the source input, not a screenshot alone.
- Verify the local export with harmless fictional text: filename, MIME intent, separator/newlines, no background value, and no image or contact metadata. Review downloaded content before sharing it. No persistence, remote recipients, export of images, printing or clipboard control is implemented.
- Current browser fixture fills Hello moon, checks visible body and ten-character count, selects Rose, then checks the actual inline background RGB value. File payload and blank-input examples are additional review scenarios, not already asserted by that hosted case.
- The example is unsuitable for authentic personal correspondence, private data, bulk sending or an official franchise communication. Reload resets to initial values; use the component only as a local example.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/postcard-composer/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`postcard-composer.css`](postcard-composer.css) defines the scene and responsive controls, [`postcard-composer.js`](postcard-composer.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/postcard-composer.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/postcard-composer/` and stop the development server when finished. In the published gallery, select Postcard Composer and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-postcard-composer`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/postcard-composer" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-postcard-composer/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=postcard-composer PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
