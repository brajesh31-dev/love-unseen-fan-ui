# Support for Love Unseen Fan UI

This is the repository's support guide for twenty-five standalone, illustrated HTML/CSS/JavaScript components and their twilight-journal gallery. It is an unofficial fan-inspired software project, not an anime service, official franchise portal, attendance system, diary platform or hosted support desk. Examples use fictional values and local interaction state.

## Start with the right entry point

- [Live gallery](https://brajesh31-dev.github.io/love-unseen-fan-ui/) — search the twenty-five panels, select a chapter and open its embedded preview or independent page.
- [README](README.md) — installation boundaries, directory of chapter names, component packages and local setup instructions.
- [Design notes](DESIGN.md) — the existing twilight paper/ink visual language; keep the component's function legible instead of substituting a static illustration for working controls.
- [Contributing](CONTRIBUTING.md) — change scope, verified reproduction, actual browser tests, and local archive checks.
- [Security policy](SECURITY.md) — the confidential route for suspected security vulnerabilities.
- [Issue list](https://github.com/brajesh31-dev/love-unseen-fan-ui/issues) — check whether an ordinary bug or improvement has already been reported.

## Select a support route

| Situation | Appropriate starting point |
| --- | --- |
| How a local chapter works | Its standalone example and directory README |
| Broken control, wrong value, state leak or unusable keyboard action | Bug report with a reproducible fictional scenario |
| Missing documentation or misleading package command | Documentation improvement with the exact file and section |
| Accessibility issue, including motion, keyboard, zoom or contrast | Bug report with input method, browser and observed barrier |
| New reusable interaction or useful API | Feature request specifying an actual user task |
| Suspected vulnerability or confidential exposure | Private route in SECURITY.md, not a public form |
| GitHub sign-in, billing or unrelated platform failure | The platform's own help or support resources |

This repository does not promise a response time, maintained support channel outside GitHub, commercial warranty, compatibility with every browser, or delivery of every proposed feature. Do not send private information in the hope of faster support.

## Reproduce the problem without private data

1. Note the exact page, chapter slug and whether you used the gallery preview or a standalone page. For example, the Gallery's Invitation RSVP chapter is different from its independent [standalone page](https://brajesh31-dev.github.io/love-unseen-fan-ui/invitation-rsvp/).
2. Record the starting state and a short sequence of keyboard or pointer actions. Describe the visible result or value, then contrast it with what you expected. Use fictional names and dates.
3. Record browser name/version, operating system, approximate viewport width, zoom, input method, and whether reduced motion is enabled when relevant. Do not include device identifiers, private browser history or unrelated screenshots.
4. If you have a local checkout, record the commit hash or exact archive version. Compare the published route and the local version rather than assuming they are identical.
5. If appropriate, note a reproducible console error with sensitive paths, tokens and personal information removed. Reports that contain sensitive details should instead follow SECURITY.md.
6. Check whether the issue is reproducible after reloading the actual standalone page and after returning to the gallery. A failure in one route may not affect the other.

For example, report whether a local memory card expected to filter by motif still appears after the filter changes; whether a decorative constellation's undo removes the correct segment; or whether the study allocation remains bounded by its total. A screenshot can clarify styling, but state changes, focus behavior and exact values are more useful than a screenshot alone.

## Local verification

Run a local HTTP server from the repository root rather than opening files directly if the gallery or embedded preview does not resolve its relative routes:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in your own browser. The gallery and chapter rendering require no production account or registry credential. Stop the local server when finished.

For source maintainers, the existing browser dependency is a separate development-only Playwright installation. Follow the exact isolated runtime instructions in CONTRIBUTING.md. The source browser suite uses `node tools/verify-all.cjs`; the archive verifier is `bash tools/verify-pack.sh`; the search-discovery contract verifier is `node tools/verify-seo.cjs .`. The latter checks exact public URLs and metadata, not a guarantee of search ranking, indexing or browser behavior. When you cannot run a check, say so.

## Package or deployment questions

The current illustrated npm manifests are for local archives, not public code-only registry payloads. A missing package in a public registry is not itself a gallery bug. Use the documented isolated local archive workflow, include the actual command and sanitized error if it fails, and do not upload illustrative archives, access tokens or private npm configuration.

The repository's [Pages verification workflow](.github/workflows/gallery.yml) tests the gallery, components, local package installations and the assembled site. Its success is evidence at the examined revision, not permanent coverage of future commits. Check the [Actions history](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions) for the relevant commit rather than requesting that failing checks be skipped.

## After reporting

Keep one issue focused on one independently reproducible problem; add new observations to the same discussion if they concern that problem. Respect the repository's actual maintainer review process and the rights of other contributors. A request may be deferred, narrowed, merged after review, or closed with an explanation. Do not close or mark an issue fixed merely because a potential improvement has been discussed.

For suspected vulnerability or confidential information, use the security policy; for behavior that violates community rules, do not post personal details publicly. The original software's MIT grant excludes fan illustrations and underlying franchise intellectual property; see [LICENSE](LICENSE).

## Distinguish strict candidate and original source

Memory Constellation stays original source-only (fixed CSS illustration and named runtime). Proposed strict code-only v0.1.0 has 24 other controls plus umbrella, no HTML or art, consumer supplies compatible isolated markup and labels. Invitation RSVP/Club Badges named source markup not archived; generic script uses host values with synthetic labels. Study Blocks shows OVER rather than refusing values, and Twilight Gradient is manual text readout rather than copy button. Sky Tile Mosaic recolors, clear preserves selected shade. Existing source regression for Meeting Slip empty endpoints distinguishes unavailable affected row and unchanged other duration.

For an installed issue give exact identity/version/digest, actual individual or umbrella JS/CSS response paths and host markup context, no personal or named source records. Local archive readiness and registry availability are distinct; public npm staging deferred. Do not attempt actual invitations, communications, booking or export for support screenshots; no audio/music beyond text categories. See [Package inventory](docs/PACKAGES.md), [Installation](docs/INSTALLATION.md).
