# Club Badges: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Native selector values map a fictional person to one badge. Assign overwrites previous badge for same key; unchanged selection does not create duplicates. Summary counts keys by Art/Books/Music; Music is category label only, no audio. Existing source HTML names excluded from new strict package; no real students, awards or profile data.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLSelectElement` |  |
| `#badge` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#badges` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](club-badges.js)
