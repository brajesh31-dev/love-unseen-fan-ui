# Memory Constellation: native DOM API

[Source](index.html) · [Runtime](memory-constellation.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#date` | input; type=date; value=2026-07-10 | read fictional date on Pin |
| `#note` | input; maxlength=60; value=Sky postcards | read trimmed toy note |
| `#save` | button; no declared attributes | click: append local entry |
| `#undo` | button; no declared attributes | click: remove latest inserted pin |
| `#filter` | select; no declared attributes | change: visible motif subset |

- `#filter`: All motifs (`All motifs`), Crescent (`Crescent`), Star (`Star`), Rose sky (`Rose sky`), Cloud (`Cloud`)

Declared output nodes:

- `#summary` (span)
- `#portraits` (div)
- `#timeline` (div)
- `#status` (p) role=status

Private selected portrait index and local entries with motive index/date/trimmed note. Pin requires date and nonblank note, appends entry; visible list filters by motif and sorts by date; equal dates preserve insertion order. Undo removes latest inserted entry globally, not latest visible/date-sorted. Filter can hide entries. Exact original runtime embeds franchise character names and CSS references a fixed WebP. Entire control held from strict code-only distribution, source-gallery-only.

Pin trims note, leaves fields intact and permits duplicates. Selecting motif alone does not pin. Filter count shown/total pinned distinct; Undo global LIFO regardless of date/filter. Failed pin sets status, valid pin/undo update it. Native disabled prevents empty Undo. No real diary, persistence or export. Held for named runtime and artwork link.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
