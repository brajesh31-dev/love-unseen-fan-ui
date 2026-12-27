# Texture Caption: native DOM API

[Source](index.html) · [Runtime](texture-caption.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#motif` | select; no declared attributes | input: change existing decorative option |
| `#desc` | input; maxlength=100; value=A soft pearl postcard | input: caption and raw count |

- `#motif`: Dots (`Dots`), Ridges (`Ridges`), Waves (`Waves`)

Declared output nodes:

- `#summary` (span)
- `#texture` (div) role=img
- `#caption` (p)
- `#status` (p) role=status

Native decorative motif Dots/Ridges/Waves assigned data-motif attribute and aria-label of texture div; description copied into caption as motif separator and raw description. Summary desc.length UTF-16 code units, no text trimming or required validation. This is CSS decoration and user-entered text, not tactile/material measurements, actual image metadata or accessibility certification.

Selector changes decorative data attribute, CSS determines pattern, no physical sensing or fabrication. Description text might include spaces and Unicode units counted as JS length. Empty valid; caption still has motif and separator. No image download, metadata preservation or real accessibility claim.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
