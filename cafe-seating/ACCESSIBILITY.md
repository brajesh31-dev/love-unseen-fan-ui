# Accessibility: Cafe Seating

Native table/size labels. Generated Release labels use zero-based index even though displayed table names are human-readable; inspect row context, redraw can lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#table` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=number, min=1, max=4 |
| `#book` | `HTMLButtonElement` |  |
| `#tables` | `HTMLDivElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](cafe-seating.css) · [Testing](TESTING.md)
