# Accessibility: Envelope Index

Native folder/view and title labels; generated Delete names may repeat, use row context. Redraw can lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#envelopes` | `HTMLDivElement` |  |

Use native keyboard semantics; summary is separate from status and not necessarily automatically announced. Review focus after redraw, 930/390/320 CSS pixels, accessible text, zoom and reduced motion. These are review criteria, not certified conformance.

[Markup](index.html) · [Styles](envelope-index.css) · [Testing](TESTING.md)
