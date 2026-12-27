# Picnic Checklist: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/picnic-checklist/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="picnic-checklist/index.html" title="Picnic Checklist interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Verified original-code GitHub preview

Reserved name `@brajesh31-dev/loveunseen-picnic-checklist`, source manifest v0.1.0. The illustrated manifest includes assets and is not proof of publication. The verified v0.1.0 original JS/CSS edition omits artwork, neutral SVG, HTML, examples and generated docs/type files unless independently approved. New `types/component.d.ts` here is a source-only selector contract, not runtime or automatically packaged API. Supply independently authorized host markup and decoration. The verified package exports script `.` or `./script.js`, CSS `./style.css` as verified in the actual artifact; no class or auto-mount export.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/loveunseen-picnic-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This command refers to the verified GitHub Packages version. Actual public npm submission remains deferred. Public npm submission deferred. Preserve the existing original source and its rights notice. No public npm submission made.

## Host-specific constraints

Add does not clear field; blanks ignored, duplicates accepted. Reset toggles done only. Progress max Math.max(1,length) safe for original nonempty list. No scheduling, real invitation, inventory or export.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
