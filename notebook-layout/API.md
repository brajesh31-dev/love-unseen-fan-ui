# Notebook Layout: native DOM API

[Source](index.html) · [Runtime](notebook-layout.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#width` | input; type=range; min=40; max=100; value=80 | input: relative width percent |
| `#spacing` | input; type=range; min=12; max=24; value=16 | input: unitless line-height times10 |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#page` (div)
- `#status` (p) role=status

Two native ranges: width40–100 percentage of host, spacing12–24 mapped to unitless CSS lineHeight (divide by10). Set #page width and lineHeight, summary selected percentage and one-decimal spacing. This is responsive text preview, not physical paper size, print layout measurement, readability score or fabrication.

Spacing is unitless line-height relative to computed font size, not px. Width percentage depends on parent layout/borders; summary requested width, not measured text or printable page. No actual document publication or file output.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
