# Star Garland

Arrange a repeating decorative paper garland with configurable motif count and repeat pattern.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local journal only.

![Existing illustrated Star Garland scene from the decorative sky chapter](assets/star-garland.webp)

## Contents

- [Interaction tour](#interaction-tour)
- [Pattern state and DOM contract](#pattern-state-and-dom-contract)
- [Worked sequence and count examples](#worked-sequence-and-count-examples)
- [Keyboard and presentation](#keyboard-and-presentation)
- [Limits and review checklist](#limits-and-review-checklist)
- [Open and integrate the example](#open-and-integrate-the-example)
- [Isolated local archive installation](#isolated-local-archive-installation)
- [Verify the actual implementation](#verify-the-actual-implementation)

## Interaction tour

Star Garland is a repeat-pattern paper decoration for the twilight journal. A native select chooses one of three preset sequences, and a slider chooses how many motifs the preview will contain. The work area displays a flexible row of textual star, moon or cloud symbols against a dark panel with a dashed pink top edge. The actual preview is a row of generated span elements containing characters, not individual image files, an SVG illustration, a canvas, or a physical crafting template.

The starting state is Star and moon, motif count6. The visible sequence alternates ★, ☾, ★, ☾, ★, ☾, and the strip reads `6 MOTIFS`. Changing the slider changes the number of visible elements, preserving the selected pattern. Changing the pattern keeps the existing count and rebuilds the sequence from its first character. There is no randomizer, drag reorder, manual per-symbol selection or animation that advances the sequence over time.

The upper and lower slider limits are 2 and12, with the default native step1. An odd total is valid, even for a repeating two-symbol pattern. The first symbol then appears once more than the second. The summary displays the chosen count rather than calculating a count of unique symbol types or completed repetitions.

## Pattern state and DOM contract

| Selector | Native element or output | Starting value / behavior |
| --- | --- | --- |
| `#pattern` | select | Star and moon, Star only, Moon and cloud |
| `#count` | range input | Min2, max12, default6, native step1 |
| `#garland` | generated span container | One span per configured motif |
| `#summary` | text strip | Configured count followed by MOTIFS |
| `#status` | status paragraph | Present but not updated by script |

The source pattern mapping is local and fixed:

| Selected pattern | Motif array |
| --- | --- |
| Star and moon | ★, ☾ |
| Star only | ★ |
| Moon and cloud | ☾, ☁ |

The script reads the range value as a number, obtains the corresponding array from the selected pattern map, then constructs an array of spans with the desired length. At each position i it reads the element at index i modulo the length of the motif array. The resulting glyph is assigned to the span using textContent. The container's old children are replaced with the entire newly generated sequence. The summary then displays the chosen numeric count.

This is a deterministic cyclic pattern generator, not a randomized layout. A selection maps to one array of length one or two; modulo repeats its elements until the count is reached. All patterns currently start at element zero. There is no configurable starting offset or spacing input, and changing a pattern does not preserve individual old spans or custom per-element state. The native input and select constrain ordinary values; no public programmatic API provides arbitrary patterns or total counts outside the native range.

## Worked sequence and count examples

With the default six Star and moon motifs, move the count to9. The preview becomes:

```text
★ ☾ ★ ☾ ★ ☾ ★ ☾ ★
```

There are nine spans and the summary reads `9 MOTIFS`. The final star is expected: the pattern is generated from its first entry, so an odd length leaves one more star than moon. Selecting Star only retains count9, and each of the nine spans now contains a star. Selecting Moon and cloud with count9 retains nine spans and changes the sequence to moon/cloud alternation, ending on a moon.

Move the slider to its minimum2. Moon and cloud produces one moon and one cloud, and the output reads `2 MOTIFS`. Move to the maximum12; expect six repetitions of the two-symbol array. With Star only at twelve, all twelve spans contain stars. Repeated changes do not append after the old list; an implementation with append-only behavior would violate the current contract, because draw calls replaceChildren on the garland container.

Return to six and Star and moon for the initial composition, or reload the page. There is no Reset button or persisted saved arrangement. You can compare motif ordering and actual span count with the textual summary to distinguish a count defect from a cosmetic spacing change.

## Keyboard and presentation

The motif select and count range have enclosing labels and visible focus styles. Use Tab between them and the native keyboard controls for selections and slider changes, including normal arrows and endpoints if supported by the browser. The generated spans are decorative text, not interactive buttons and not independent focus stops. The script replaces the spans without replacing the controls or introducing custom focus management.

The CSS container uses flex display with wrapping, a gap of7 pixels, 15-pixel padding, a dark navy background and dashed top border. Glyphs use a pale foreground and 28-pixel font size. At narrow widths the sequence can wrap to multiple lines. The visual number of rows is not a separate model value; spacing and exact glyph appearance depend partly on viewport, font and platform support. The summary is text, so the configured count is not communicated solely by looking at the garland. However, the summary is not explicitly a live region, the status paragraph is unused, and there is no separate accessible list description for the sequence. Glyph announcements and reading order should be assessed with real assistive technology rather than assumed.

The scene stacks at widths up to660 pixels and reduced motion disables animation and transitions. The motif list changes immediately and does not require motion. No physical light or sound output is produced by the component.

## Limits and review checklist

- Verify the initial6, odd9, minimum2 and maximum12 counts, pattern independence from count, exact cyclic ordering and replacement rather than accumulation.
- Current browser fixture sets count9 and checks nine spans, then selects Star only and checks that the final span is ★. Minimum/maximum, odd mixed-pattern ordering and replacement checks in the walkthrough are additional source-specific review examples.
- Do not claim a real garland dimension, wrapping guarantee across every font, printable template, editable vector export, random pattern, custom symbol input, save or account synchronization.
- This local demonstration uses ordinary Unicode glyphs and an existing decorative illustration. It is not an astronomy calculation or a source of new franchise assets; keep original code and art rights separate.

## Open and integrate the example

- [Live standalone chapter](https://brajesh31-dev.github.io/love-unseen-fan-ui/star-garland/)
- [Twenty-five chapter gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/)
- [Repository usage guide](../README.md) · [Design notes](../DESIGN.md) · [Support](../SUPPORT.md) · [Security](../SECURITY.md) · [Contributing](../CONTRIBUTING.md)

The companion files are independent and use relative paths: [`index.html`](index.html) declares the static structure, [`star-garland.css`](star-garland.css) defines the scene and responsive controls, [`star-garland.js`](star-garland.js) owns the interaction, and [`package.json`](package.json) describes the existing local archive. The existing [WebP illustration](assets/star-garland.webp) is part of this example. No bundler, account, external API, remote model, or production framework is required to run the standalone page.

From the repository root, use a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/star-garland/` and stop the development server when finished. In the published gallery, select Star Garland and compare the preview with the standalone link. Both addresses render the component's own document; the JavaScript is an immediately invoked script with document-scoped selectors, not a custom element, exported module, or documented public client API. For an independent embedded example, keep a separate document rather than repeating its element IDs inside the same page.

## Isolated local archive installation

The manifest is version `0.1.0`, package name `@brajesh31-dev/loveunseen-star-garland`. Its file list includes HTML, JS, CSS, README, LICENSE and illustrative assets. It is a local illustrated archive for verification, **not** a claim of registry availability or approval to distribute those assets as MIT code.

From the repository root on a shell that supports these commands:

```sh
ROOT="$PWD"
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/star-garland" --pack-destination "$WORK/archives" \
  --ignore-scripts --offline --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/loveunseen-star-garland/index.html"
```

The temporary directory is fresh so the selected tarball is the one just packed. Confirm the path before serving the installed example. Review and remove the known temporary directory when finished. Do not use `npm publish`, a registry token, or a remote package lookup as a substitute for this verified local setup. The local package includes illustrative assets; the original-code MIT grant does not authorize redistribution of the anime IP or fan illustration.

## Verify the actual implementation

The repository's existing [standalone browser suite](../tools/test-components.cjs) tests actual pages at 930, 390 and 320 pixels; at 320 it enables reduced motion. Each requested chapter test additionally checks illustration decoding, page errors and no horizontal overflow at those widths. For focused diagnosis, install the separate development test runtime using the documented setup:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
TEST_ONLY=star-garland PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" \
  node tools/test-components.cjs
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The browser runtime installation can require network access; the example itself does not. Run the full suite after a focused diagnosis, and report actual results and unavailable checks separately. The archive verifier works in clean temporary folders offline and includes the existing art payload, so it is not an online security or public distribution audit. Use [the security policy](../SECURITY.md) for a confidential report. An analysis or test pass concerns the tested revision; it is not a promise of complete accessibility or security.
