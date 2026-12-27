# Security policy

## Scope and status

Love Unseen Fan UI is a static collection of 25 independent HTML/CSS/JS demonstration pages and a gallery. No backend, account system, real invitation delivery, payment, contact synchronization, or hosted journal storage is provided by this project. The root and component manifests are local illustrated archives at 0.1.0 in the reviewed source. There are no public registry packages or release artifacts published in that baseline.

This policy describes responsible reporting and the project's intended boundaries; it does not promise monitored 24-hour response, a vulnerability bounty, a support SLA, or complete security coverage. The public site and repository may be used to reproduce issues with fictional values, not to test unrelated infrastructure or other people's accounts.

## Report privately

For a suspected security vulnerability, use GitHub's repository [Security tab](https://github.com/brajesh31-dev/love-unseen-fan-ui/security). If the **Report a vulnerability** control is available, use that private reporting flow and confirm its destination before sending. This document does not claim private vulnerability reporting is enabled; if the UI does not offer it, contact the maintainer through an already-established verified private channel or request one through a public issue without including exploit details. No dedicated security email or encryption key has been established in the current public source.

Do not put personal data, access tokens, credentials, live exploit payloads, sensitive system details or unredacted network captures into a public issue. Do not open a pull request containing an active exploit before there is a coordinated private review. For a routine non-security bug with no sensitive information, follow [CONTRIBUTING.md](CONTRIBUTING.md).

A useful report includes:

- The exact source commit or public gallery URL and the relevant component path.
- Browser/version, viewport, and whether the behavior occurs in the gallery or standalone component.
- Clear reproduction steps using harmless fictional values, expected versus actual behavior, and the affected security boundary.
- A minimized redacted proof or screenshot, with an explanation of the impact and any assumptions.
- Whether any local data was retained, rendered, copied or exported incorrectly, and a suggested safe way to verify a fix.

Keep the proof local and avoid testing versions, accounts or services that you are not authorized to access. If a report concerns a GitHub or browser platform vulnerability rather than this project's source, use the affected platform's official security reporting process.

## Data and input boundaries

Use the examples only with fictional information. The project is not designed to handle real correspondence, diaries, contact lists, attendance registers, location histories, credentials, health data or other private datasets. Browser controls can display a text preview, copy a string, or create a local download; these operations are not an authorization to distribute their contents. Inspect the result and destination before sharing a downloaded file.

The tested entry points are static documents with native controls. The repository does not promise any authentication, authorization, multi-user isolation or encryption service. Embedding a chapter in a real application does not add those capabilities. Applications that use this code are responsible for their own validation, persistence, network and access-control boundaries.

Contributions that render caller text should avoid unsafe HTML construction, preserve literal text semantics, and validate values before use. Keep local export filenames bounded and predictable. Do not introduce hidden tracking, external network calls, credential prompts or unexpected script execution in example controls.

## Verification and limitations

At the reviewed baseline, [Pages verification](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions/runs/51382153197) succeeded on [e17d006](https://github.com/brajesh31-dev/love-unseen-fan-ui/commit/e17d006294aabeda2acc732d0c3f9929efd3c70d). The [CodeQL Setup run](https://github.com/brajesh31-dev/love-unseen-fan-ui/actions/runs/51499981407) for the same commit reports overall success, but Analyze (javascript-typescript) failed during Perform CodeQL Analysis; Analyze (actions) and Adjust Configuration succeeded. The JavaScript/TypeScript analysis did not pass, and this historical run is not an audit of all alerts or a guarantee of safety. The checked-in [gallery workflow](.github/workflows/gallery.yml) verifies browser behavior, local package installs and Pages artifact counts, not a dedicated advisory scan. Its browser test runtime is fetched as a development prerequisite; it does not become a component runtime dependency.

Use `node tools/verify-all.cjs` with the documented Playwright runtime and `bash tools/verify-pack.sh` for actual source/browser/archive regression. The offline package tests do not query a vulnerability advisory service. A successful test or analysis run does not prove the absence of all vulnerabilities; it is one piece of evidence for the examined revision. Never suppress a real alert or weaken assertions solely to obtain a green result.

## Distribution and artwork

The existing root and component manifests include illustrative assets. They are local archive demonstrations, not approved public code-only registry payloads. Do not publish them, provide distribution tokens, or claim that fan illustrations are MIT-licensed. The [LICENSE](LICENSE) grant applies to original code only, excluding franchise intellectual property and fan illustrations.

Proposed strict v0.1.0 code-only distribution requires separate exact reviewed payload with eligible original JS/CSS and approved code-focused docs/license/metadata, excludes all HTML, artwork/neutral replacements, examples, named source data beyond identity, new source-side types and media. Memory Constellation is entirely source-only due fixed CSS WebP and named runtime; other generic host-value code requires synthetic markup. Actual archive/installed tests and external registry/release verification separate. No current release/availability claim. Changes to a package, workflow credential or deployment permission have security consequences and require their own review.

## Candidate integrity and historical results

Keep original source manifests private guard. Audit actual tar allowlist, package identity/version/export resolution, exact original code hashes and digest, clean offline install with scripts disabled. Browser proof loads actual installed JS/CSS path/response bytes, authorized source art/HTML as external fixture only; no source fallback. Public npm staging deferred. No actual export, booking, record, invitation, music/audio or external action requested by this documentation. Verify distinct current source, installed, Pages, CodeQL and advisory results; predecessor Pages pass and historical JavaScript/TypeScript CodeQL failure on e17d006 do not establish latest coverage. Keep security protections and explicit permissions; no charges, publication, registry routing or approval bypass. See [Package inventory](docs/PACKAGES.md) and [Release](docs/RELEASE.md).
