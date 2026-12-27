# Postcard Composer: actual DOM state and data contract

[Implementation](../postcard-composer.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#recipient` | input; value=Dear friend; maxlength=40 | input: mirror neutral recipient |
| `#message` | textarea; maxlength=300 | input: mirror local message/count |
| `#shade` | select; no declared attributes | input: choose paper color |
| `#export` | button; no declared attributes | click: existing plaintext request only |

- `#shade`: Pearl (`#fffaf6`), Rose (`#f3dce7`), Sky (`#dce5f6`)

## Declared outputs

- `#summary` (span)
- `#postcard` (div)
- `#to` (h2)
- `#body` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native recipient/message fields copied raw textContent to preview, shade changes CSS background. Summary body.length counts UTF-16 code units only, not recipient or words; no readiness validation. Existing Download concatenates recipient newline message as local plaintext, no artwork, network action, sending or actual communication. No download executed during doc or fixture.

## Edge behavior

Native maxlength bounds ordinary editing; JS count UTF-16 (some Unicode visible graphemes count multiple). Title/recipient not included in count. Empty message allowed. Existing optional plaintext download contains only local entered text; no actual output created or message sent.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
