# Moon Ornament: native DOM API

[Source](index.html) · [Runtime](moon-ornament.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#phase` | select; no declared attributes | input: decorative shape selector |
| `#angle` | input; type=range; min=0; max=360; value=0 | input: toy rotation |

- `#phase`: Full (`Full`), Crescent (`Crescent`), Half (`Half`)

Declared output nodes:

- `#summary` (span)
- `#moon` (svg)
- `#status` (p) role=status

Selected Full/Crescent/Half and angle0–360 produce decorative original SVG. Rebuild dark background rect and rotating group with light circle; Crescent overlays dark circle and Half overlays a path; Full has no mask. Summary selected name and angle. This is symbolic ornament, not actual phase, sky observation, optics, physical geometry or astronomy forecast.

Angle360 is a native endpoint with same orientation as0 but different summary. Overlays chosen by phase option only; no illumination calculation, date, time or actual astronomy. No download, navigation or calibration.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
