# Moon Ornament: actual DOM state and data contract

[Implementation](../moon-ornament.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#phase` | select; no declared attributes | input: decorative shape selector |
| `#angle` | input; type=range; min=0; max=360; value=0 | input: toy rotation |

- `#phase`: Full (`Full`), Crescent (`Crescent`), Half (`Half`)

## Declared outputs

- `#summary` (span)
- `#moon` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Selected Full/Crescent/Half and angle0–360 produce decorative original SVG. Rebuild dark background rect and rotating group with light circle; Crescent overlays dark circle and Half overlays a path; Full has no mask. Summary selected name and angle. This is symbolic ornament, not actual phase, sky observation, optics, physical geometry or astronomy forecast.

## Edge behavior

Angle360 is a native endpoint with same orientation as0 but different summary. Overlays chosen by phase option only; no illumination calculation, date, time or actual astronomy. No download, navigation or calibration.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
