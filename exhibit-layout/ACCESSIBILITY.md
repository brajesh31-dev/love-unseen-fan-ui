# Accessibility: Exhibit Layout

Generated native buttons include ordinal and displayed station label; redraw lacks explicit focus restore.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#station` | `HTMLSelectElement` |  |
| `#floor` | `HTMLDivElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](exhibit-layout.css) · [Testing](TESTING.md)
