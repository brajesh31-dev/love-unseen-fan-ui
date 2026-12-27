# Postcard Composer: native DOM API

[Source](index.html) · [Runtime](postcard-composer.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#recipient` | input; value=Dear friend; maxlength=40 | input: mirror neutral recipient |
| `#message` | textarea; maxlength=300 | input: mirror local message/count |
| `#shade` | select; no declared attributes | input: choose paper color |
| `#export` | button; no declared attributes | click: existing plaintext request only |

- `#shade`: Pearl (`#fffaf6`), Rose (`#f3dce7`), Sky (`#dce5f6`)

Declared output nodes:

- `#summary` (span)
- `#postcard` (div)
- `#to` (h2)
- `#body` (p)
- `#status` (p) role=status

Native recipient/message fields copied raw textContent to preview, shade changes CSS background. Summary body.length counts UTF-16 code units only, not recipient or words; no readiness validation. Existing Download concatenates recipient newline message as local plaintext, no artwork, network action, sending or actual communication. No download executed during doc or fixture.

Native maxlength bounds ordinary editing; JS count UTF-16 (some Unicode visible graphemes count multiple). Title/recipient not included in count. Empty message allowed. Existing optional plaintext download contains only local entered text; no actual output created or message sent.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
