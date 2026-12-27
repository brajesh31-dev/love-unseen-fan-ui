# Memory Constellation: actual DOM state and data contract

[Implementation](../memory-constellation.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#date` | input; type=date; value=2026-07-10 | read fictional date on Pin |
| `#note` | input; maxlength=60; value=Sky postcards | read trimmed toy note |
| `#save` | button; no declared attributes | click: append local entry |
| `#undo` | button; no declared attributes | click: remove latest inserted pin |
| `#filter` | select; no declared attributes | change: visible motif subset |

- `#filter`: All motifs (`All motifs`), Crescent (`Crescent`), Star (`Star`), Rose sky (`Rose sky`), Cloud (`Cloud`)

## Declared outputs

- `#summary` (span)
- `#portraits` (div)
- `#timeline` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private selected portrait index and local entries with motive index/date/trimmed note. Pin requires date and nonblank note, appends entry; visible list filters by motif and sorts by date; equal dates preserve insertion order. Undo removes latest inserted entry globally, not latest visible/date-sorted. Filter can hide entries. Exact original runtime embeds franchise character names and CSS references a fixed WebP. Entire control held from strict code-only distribution, source-gallery-only.

## Edge behavior

Pin trims note, leaves fields intact and permits duplicates. Selecting motif alone does not pin. Filter count shown/total pinned distinct; Undo global LIFO regardless of date/filter. Failed pin sets status, valid pin/undo update it. Native disabled prevents empty Undo. No real diary, persistence or export. Held for named runtime and artwork link.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
