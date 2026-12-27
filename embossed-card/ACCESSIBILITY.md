# Accessibility: Embossed Card

Generated buttons named cell/current motif, selection redraw restores clicked cell focus; Undo disabled empty history.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motif` | `HTMLSelectElement` |  |
| `#stamp` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](embossed-card.css) · [Testing](TESTING.md)
