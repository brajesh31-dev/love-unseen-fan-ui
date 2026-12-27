# Twilight Gradient: actual DOM state and data contract

[Implementation](../twilight-gradient.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=color; value=#253453 | input: first CSS color |
| `#b` | input; type=color; value=#eab0c4 | input: second CSS color |
| `#angle` | input; type=range; min=0; max=360; value=90 | input: gradient CSS angle |

No native select options.

## Declared outputs

- `#summary` (span)
- `#gradient` (div)
- `#css` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native color values and angle0–360. Builds exact string linear-gradient(angledeg, colorA, colorB), assigns to CSS background and writes same literal string to #css text. There is no computed color analysis, real sky simulation, gradient file or export. Native angle360 equivalent visual direction0 while string retains chosen number.

## Edge behavior

String is source CSS declaration value not actual computed style serialization; browser may normalize color strings if reading computed style. No physical twilight/light prediction, real location, colorimeter, material guidance or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
