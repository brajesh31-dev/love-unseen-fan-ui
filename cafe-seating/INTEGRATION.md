# Integrating Cafe Seating

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-cafe-seating@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](cafe-seating.css) and deferred [classic script](cafe-seating.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#table` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=number, min=1, max=4 |
| `#book` | `HTMLButtonElement` |  |
| `#tables` | `HTMLDivElement` |  |

Three fixed fictional tables capacities 2/4/3. Reserve locally accepts integer 1 through selected capacity only when table empty; second hold rejected, not cumulative. Release zeroes selected table, even already empty. Summary held seats sum; status may remain stale after release. No actual cafe booking, payment or external communication.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
