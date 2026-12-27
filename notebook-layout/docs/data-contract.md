# Notebook Layout: actual DOM state and data contract

[Implementation](../notebook-layout.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#width` | input; type=range; min=40; max=100; value=80 | input: relative width percent |
| `#spacing` | input; type=range; min=12; max=24; value=16 | input: unitless line-height times10 |

No native select options.

## Declared outputs

- `#summary` (span)
- `#page` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native ranges: width40–100 percentage of host, spacing12–24 mapped to unitless CSS lineHeight (divide by10). Set #page width and lineHeight, summary selected percentage and one-decimal spacing. This is responsive text preview, not physical paper size, print layout measurement, readability score or fabrication.

## Edge behavior

Spacing is unitless line-height relative to computed font size, not px. Width percentage depends on parent layout/borders; summary requested width, not measured text or printable page. No actual document publication or file output.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
