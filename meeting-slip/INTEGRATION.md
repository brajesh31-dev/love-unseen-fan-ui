# Integrating Meeting Slip

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-meeting-slip@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](meeting-slip.css) and deferred [classic script](meeting-slip.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=time |
| `#b` | `HTMLInputElement` | type=time |
| `#c` | `HTMLInputElement` | type=time |
| `#d` | `HTMLInputElement` | type=time |

Four native times map to same-day mock minute windows; overlap max(0,min(end)-max(start)). Reversed or blank window yields Check windows; individual duration clamps reversed to zero or unavailable if missing. Equal endpoints valid zero, touching windows no overlap. No real scheduling, sending, calendar or notifications.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
