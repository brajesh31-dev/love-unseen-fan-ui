# Accessibility: Border Proof

Native range/select/color labels; numeric width/style available as text independently of color.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=1, max=12 |
| `#style` | `HTMLSelectElement` |  |
| `#color` | `HTMLInputElement` | type=color |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](border-proof.css) · [Testing](TESTING.md)
