# Accessibility: Lamp Proof

Labels and numerical contrast/status independent of color perception; test actual host separately.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#light` | `HTMLInputElement` | type=range, min=0, max=255 |
| `#ink` | `HTMLSelectElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](lamp-proof.css) · [Testing](TESTING.md)
