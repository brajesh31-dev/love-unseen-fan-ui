# Accessibility: Library Shelf

Native filter selection/checkbox, generated names include title and mark state. Filter may hide focused button after redraw; Tab onward.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#genre` | `HTMLSelectElement` |  |
| `#unread` | `HTMLInputElement` | type=checkbox |
| `#books` | `HTMLDivElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](library-shelf.css) · [Testing](TESTING.md)
