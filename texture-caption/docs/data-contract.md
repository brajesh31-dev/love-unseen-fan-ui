# Texture Caption: actual DOM state and data contract

[Implementation](../texture-caption.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#motif` | select; no declared attributes | input: change existing decorative option |
| `#desc` | input; maxlength=100; value=A soft pearl postcard | input: caption and raw count |

- `#motif`: Dots (`Dots`), Ridges (`Ridges`), Waves (`Waves`)

## Declared outputs

- `#summary` (span)
- `#texture` (div) role=img
- `#caption` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native decorative motif Dots/Ridges/Waves assigned data-motif attribute and aria-label of texture div; description copied into caption as motif separator and raw description. Summary desc.length UTF-16 code units, no text trimming or required validation. This is CSS decoration and user-entered text, not tactile/material measurements, actual image metadata or accessibility certification.

## Edge behavior

Selector changes decorative data attribute, CSS determines pattern, no physical sensing or fabrication. Description text might include spaces and Unicode units counted as JS length. Empty valid; caption still has motif and separator. No image download, metadata preservation or real accessibility claim.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
