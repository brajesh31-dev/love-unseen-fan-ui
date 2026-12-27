# Accessibility: Constellation Drawing

Persistent native point buttons named Star 1–5, summary counts selections; SVG is decorative.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stars` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](constellation-drawing.css) · [Testing](TESTING.md)
