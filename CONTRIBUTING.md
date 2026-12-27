# Contributing to Love Unseen Fan UI

## Scope

This repository contains 25 independent static UI chapters arranged as a twilight correspondence journal, with a shared gallery. Read the [README](README.md), [DESIGN.md](DESIGN.md), [SECURITY.md](SECURITY.md) and [LICENSE](LICENSE) before proposing a change. Make real improvements that can be exercised by a visitor; do not add duplicate or decorative-only files simply to increase counts.

The themes are unofficial and the layouts incorporate existing illustrated assets. Keep correspondence, campus, creative and print examples fictional, respectful and local. Do not add actual contact collection, external deliveries, live school records, account systems or real-world services as part of a UI example without a separate authorized and reviewed project.

## Before editing

Start with a reproducible problem or a concrete improvement. Identify the affected chapter slug, input/action, expected behavior and observed behavior. Check the current main source and live gallery before assuming an issue is still present. Run only the tests needed for diagnosis during investigation, and finish with the full regression for a production change.

The repository's maintained default branch is main. For maintainer work, keep exactly one meaningful file/path per commit, retain the existing history, and avoid force updates or artificially manufactured changes. If an external contributor does not have write permission, use a normal GitHub review/PR process appropriate to that access. The maintainer must review and verify changes before incorporating them into main. Do not bypass platform protections or claim a pending work item is complete.

## Source organization

Each chapter owns an `index.html`, a slug-matching CSS and JS file, assets, README, LICENSE and package manifest. The gallery's root HTML/CSS/JS is separate from each chapter's interactive page. A gallery card selects an independent embedded example and links to the standalone entry point. An ordinary chapter change should not affect another chapter's state or change gallery behavior unexpectedly.

Preserve actual names, source paths and the relationship between the gallery and standalone demos. The repository currently uses standalone HTML, CSS and JS pages, not a formal framework or custom-element SDK. If proposing a reusable API, type declarations or a different architecture, document the current behavior and scope a real implementation and contract tests rather than merely renaming the architecture.

Keep the following kinds of contributions distinguishable:

- **Documentation:** accurate setup, examples, limitations and visible status that match current source.
- **Behavior:** an actual input or action changes a real state and returns the expected result.
- **Visual changes:** an intentional update to theme, layout, typography or transitions, without hiding actual controls.
- **Accessibility:** native semantic controls, keyboard behavior, focus, visible state text or reduced-motion treatment.
- **Tooling:** better verification or reproducibility without skipping meaningful existing assertions.
- **Distribution:** changes to archives, licenses, registry, workflow permissions, artifacts or release metadata. These require separate review because current illustrated archives are not public code-only packages.

## Local development

From a checkout of the repository, serve the root on a loopback address:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Use the gallery and standalone entry point in a browser. Record the exact before/after interaction and confirm that related components remain unaffected. Check whether the changed file is included in the existing umbrella or component manifest and preserve relative image, style and script paths.

For the verified browser test environment:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The development runtime install can need a network; actual UI examples need no dependency at runtime. The archive checks use a fresh local npm cache and offline consumer installations. Do not use the public npm registry as a substitute for a missing local archive. Do not publish or put registry credentials into the repository.

For a narrower change, the existing standalone suite supports `TEST_ONLY`. For example, run `TEST_ONLY=memory-constellation PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/test-components.cjs` during diagnosis. Then clear that filter and run the full suite before claiming coverage of all chapters. Test the actual UI, not only a source string or screenshot. A source-only change may also be checked for correct Markdown links and truthful source references before submission.

## Interaction and accessibility review

Choose native controls appropriate to the action. Preserve labels, visible focus, sensible DOM order, and a textual result or count when a visual motif changes. Avoid making color or animations the only sign of selection. Preserve local undo or reset behavior wherever claimed. Check validation at input boundaries and verify that a failed action does not silently change unrelated state.

The current browser suite runs widths of 930, 390 and 320 px, with reduced motion at 320. Review the actual output at those widths and check meaningful keyboard steps. A visual change should remain usable without animation and should not add horizontal overflow. Respect fictional representations; avoid stereotypes or making accessibility claims unsupported by the actual test.

When a chapter offers a copied CSS value or local export, verify the exact returned content, not just the button click. Where a count or geometry is derived, test valid boundary cases and a reversible action. For an input that renders text, use literal, harmless sample text and check that it is displayed rather than interpreted as markup. Never insert sensitive or real identifiers into a test fixture.

## GitHub Actions and package checks

The checked-in [gallery workflow](.github/workflows/gallery.yml) installs Playwright 1.56.0, runs the component and gallery suites and then performs the clean local archive install checks. It assembles the Pages artifact from the umbrella manifest and verifies it includes 26 HTML pages and 26 WebP images. Deployment is restricted to successful main runs, not pull-request runs. Do not change those expectations unless a genuine corresponding source change requires new count data and preserves other checks.

A matching local archive test does not prove a registry package is published, code-only or cleared for distribution. Keep the current local illustration-inclusive manifests distinct from any future code-only packaging work. Never add registry secrets, loosen workflow permissions, rewrite branch history or skip the hosted browser gate as an accidental side effect of a documentation or UI contribution.

## Review checklist

- [ ] A meaningful issue or improvement is described and existing behavior was examined.
- [ ] The affected source path is known, and the change is limited to its intended purpose.
- [ ] Standalone and gallery entry points still resolve correctly.
- [ ] Changed controls produce the expected local result, including relevant bounds and reversal.
- [ ] Keyboard use, focus, responsive layout and reduced-motion treatment were reviewed where relevant.
- [ ] Existing assertions still verify genuine behavior; updated expectations correspond to actual changes.
- [ ] Source references, links, status and package instructions match the current verified revision.
- [ ] No personal data, credentials, external tracking, copied franchise content or misleading publication claim was added.
- [ ] If implementation or artifacts changed, run the applicable browser and packaging gates; report any checks that could not be run.

Describe verification accurately: include the exact command, tested path or revision, and outcome. If a check was blocked, explain the limitation rather than treating it as a pass. Include a visual description or screenshot only when it helps reviewers understand a genuinely changed UI.

## Rights and privacy

Original code contributions are subject to the existing [LICENSE](LICENSE); fan illustrations and underlying intellectual property are excluded from its MIT grant. Use only original code or material whose rights permit the intended contribution. Do not add copied anime artwork, logos, licensed recordings, third-party illustrations, private correspondence, or real personal photographs. A decorative theme does not establish permission to redistribute third-party material.

Report security-sensitive changes privately following [SECURITY.md](SECURITY.md). Keep ordinary issue discussions and test values fictional and redact confidential details. Do not claim a vulnerability was fixed unless the actual source change and an appropriate verification support that statement.

## Exact model and strict code-only preparation

Study Blocks permits over-budget slider values and reports OVER, not rejection; Twilight Gradient shows a CSS string, not a clipboard API; Sky Tile Mosaic paints/recolors and Clear, not toggle. Preserve enhanced source regressions for Meeting Slip invalid/blank endpoints and duration rows, Envelope Fold exact node counts, Ribbon Palette duplicate ordering/Undo, Sky Tile Mosaic keyboard focus and recolor/reset, Border Proof actual width/style/color. Club Badges and Invitation RSVP read host value keys; named original HTML remains source-only and generic consumer uses neutral synthetic data. Music is a category label only, no audio.

Keep source manifests private. Strict proposed v0.1.0 contains 24 audited generic JS/CSS pairs plus umbrella, approved code-focused docs/license/metadata. Memory Constellation source-only due fixed art and named runtime. No HTML, original or neutral replacement art, examples, named data beyond identity, new types/media/tools. Preserve original source and SEO. Source archive is distinct; strict install requires original byte/allowlist/exports and installed response provenance in separate synthetic consumers. Public npm staging deferred; never claim registry availability from a working archive. See [Package inventory](docs/PACKAGES.md), [Testing](docs/TESTING.md), [Release](docs/RELEASE.md).
