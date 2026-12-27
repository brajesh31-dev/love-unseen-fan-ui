# Cafe Seating

![Existing authorized source illustration](assets/cafe-seating.webp)

Allocate parties to sample cafe tables with seat capacity checks and release reservations.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Three fixed fictional tables capacities 2/4/3. Reserve locally accepts integer 1 through selected capacity only when table empty; second hold rejected, not cumulative. Release zeroes selected table, even already empty. Summary held seats sum; status may remain stale after release. No actual cafe booking, payment or external communication.

Table cards show held/capacity, total seats held.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](cafe-seating.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#table` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=number, min=1, max=4 |
| `#book` | `HTMLButtonElement` |  |
| `#tables` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tables` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-cafe-seating@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper/café/school-note decorative models only.
