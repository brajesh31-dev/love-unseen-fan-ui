# Invitation RSVP: native DOM surface

Existing selectors, input/change/click handlers and observed values form source interface, not runtime class or JS SDK.

Generic runtime maps chosen fictional selector key to Yes/Maybe/No. Record overwrites existing reply, summary counts only Yes; Maybe/No still stored row. No delete, export, actual invitation or attendee contact. Fixed source HTML names excluded from strict candidate; do not enter real contacts.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#friend` | `HTMLSelectElement` |  |
| `#reply` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#list` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may reconstruct child nodes, so stale references are not supported. Assigning input value alone does not dispatch its native event. Use unique compatible markup isolated in a document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](invitation-rsvp.js)
