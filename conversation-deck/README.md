# Conversation Deck

Deal a gentle fictional conversation prompt, skip it or mark it complete; replay the deck.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated twilight conversation scene](assets/conversation-deck.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Deck state and DOM contract](#deck-state-and-dom-contract)
- [Worked sequence](#worked-sequence)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

The fourth correspondence chapter shows a single fictional conversation question on a paper card, a distinct-completion counter and three native buttons. It can be used to demonstrate a finite cyclic sequence, with a choice to mark the current card complete or move past it without completion. No text answer is entered or stored. The prompts are fixed, local strings; there is no conversational model, remote suggestion generator, audio recording, social account or private-message submission feature.

The card order in the source is fixed:

| Index | Prompt |
| --- | --- |
| 0 | Favorite season? |
| 1 | A sound you enjoy? |
| 2 | A favorite book? |
| 3 | A place to revisit? |

The first card appears with `0/4 COMPLETE`. Complete card marks the current question as complete and advances to the next. Next card only advances. After the fourth card, either advancement action cycles to the first. Reset deck returns the index to zero and clears all completion records. A prompt may be revisited or skipped repeatedly; the deck is neither shuffled nor consumed.

## Deck state and DOM contract

| Selector | Native element or output | Purpose |
| --- | --- | --- |
| `#prompt` | paper-styled div | Renders the current local question |
| `#summary` | strip span | Displays distinct completed indices out of four |
| `#done` | button | Adds current index to a Set, then advances |
| `#skip` | button | Advances without modifying completion |
| `#reset` | button | Clears the Set and returns to index zero |
| `#status` | status paragraph | Present in HTML but not updated by script |

The model is a four-element array of texts, a current index and a Set of completed indices. The index uses modulo four arithmetic to wrap. A Set records unique card indices, so completing an already marked question again does not inflate the count. The counter is the Set size followed by /4 COMPLETE, not the number of times the Complete card button has been pressed. A separate display of which specific questions have been completed is not currently rendered. There is no undo for an individual completion; Reset deck clears every completion at once.

The draw function writes only the current prompt and summary as text content. The buttons remain in their original document positions and receive no extra event or focus management. The model stays inside a document-scoped immediately invoked script; no API for supplying custom prompt arrays or arbitrary total count is provided. The number four is a fixed part of the current source, including modulo arithmetic and count display. If a future revision supports variable deck length, its model, empty state and denominator must be reviewed together so the displayed question and progress stay consistent.

## Worked sequence

Begin on Favorite season? at zero. Choose Complete card: the first index is marked and the second question A sound you enjoy? becomes visible, with `1/4 COMPLETE`. Choose Next card: the displayed text becomes A favorite book? without changing the count. Next card again advances to A place to revisit? and one more Next card returns to Favorite season?. The counter is still one because skips do not complete cards.

Complete the first question again. It advances to the second question, but the counter remains one because the current index was already present in the Set. Complete the second, third and fourth cards in sequence. The counter increases to two, three and four, and the current question wraps to Favorite season?. At `4/4 COMPLETE` there is no terminal lock or completion screen: both completion and skipping continue cycling. Completing again cannot increase the counter beyond four.

Finally choose Reset deck while observing a later question. It restores Favorite season? with `0/4 COMPLETE`; the previous state is not retained. Reloading a standalone document or opening a fresh preview also begins from that initial state. The user does not need to write an actual answer to perform any of these transitions, and tests should avoid including real personal conversation.

## Keyboard and presentation

The three controls are labeled native buttons. Tab through the controls and use Enter or Space to activate each. Completion and skipping update the paper text and summary without recreating or intentionally moving focus from the clicked control. Reset has no additional keyboard shortcut. The current prompt and index summary are rendered visually as text; the status paragraph is present but unused and neither changing text field is explicitly a live region. Do not promise automatic announcement of the next question or completion state without testing it with assistive technology.

The common style uses paper textures, serif display typography, a separate controls panel and visible focus styling. The scene stacks at narrow widths (660 pixels and below) and the shared hover movement/transition is disabled for reduced motion. The deck does not play audio or automatically hand cards to a user. The card changes only as a result of its explicit local button actions.

## Limits and review checklist

- Verify the initial prompt, completion then advancement, skip without completion, wrap from fourth to first, duplicate completion, reaching four, continued cycles and reset.
- Preserve the unique-count semantics. A simple increment-on-click counter would incorrectly count replayed completions.
- No per-card undo, stored answers, prompt editing, shuffle, timers, topics, external delivery or multi-user state exist. Keep documentation aligned if any of those are introduced by a reviewed implementation.
- The current automated browser fixture clicks Complete card, expects `1/4 COMPLETE`, then clicks Next card and expects A favorite book?. Full replay, duplicate completion and reset behavior in the walkthrough are additional review cases, not assertions already present in that fixture.
- Keep the illustrations and paper styling secondary to readable text and reliable controls. This chapter does not play audio or record conversations; do not publish other people's recordings or private conversation details.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/conversation-deck/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`conversation-deck.css`](conversation-deck.css) defines the scene and responsive controls, [`conversation-deck.js`](conversation-deck.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/conversation-deck.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/conversation-deck/` and stop the development server when finished. In the published gallery, select Conversation Deck and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-conversation-deck`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/conversation-deck" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-conversation-deck/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=conversation-deck PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
