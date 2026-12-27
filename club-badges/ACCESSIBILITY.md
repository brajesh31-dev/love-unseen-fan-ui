# Accessibility: Club Badges

Native selects and explicit Assign button; text category counts. Cards static, no real distribution or communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLSelectElement` |  |
| `#badge` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](club-badges.css) · [Testing](TESTING.md)
