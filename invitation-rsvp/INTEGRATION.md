# Integrating Invitation RSVP

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. No HTML, artwork, neutral substitutes, source-only types, examples, fixtures or media. Compatible authorized host markup required; GitHub package version and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/loveunseen-invitation-rsvp@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as selector contract. Load [CSS](invitation-rsvp.css) and deferred [classic script](invitation-rsvp.js) once after markup exists. Isolate document/iframe instead of duplicate IDs in single DOM. No module import, runtime exports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#friend` | `HTMLSelectElement` |  |
| `#reply` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Generic runtime maps chosen fictional selector key to Yes/Maybe/No. Record overwrites existing reply, summary counts only Yes; Maybe/No still stored row. No delete, export, actual invitation or attendee contact. Fixed source HTML names excluded from strict candidate; do not enter real contacts.

External persistence and service actions are outside this source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
