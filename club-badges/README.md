# Club Badges

![Existing authorized source illustration](assets/club-badges.webp)

Assign a campus club badge to each fictional attendee and count badges by category.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native selector values map a fictional person to one badge. Assign overwrites previous badge for same key; unchanged selection does not create duplicates. Summary counts keys by Art/Books/Music; Music is category label only, no audio. Existing source HTML names excluded from new strict package; no real students, awards or profile data.

Generic badge rows and category totals.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](club-badges.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLSelectElement` |  |
| `#badge` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#badges` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-club-badges@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper/café/school-note decorative models only.
