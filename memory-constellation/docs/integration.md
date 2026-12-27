# Memory Constellation: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/memory-constellation/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="memory-constellation/index.html" title="Memory Constellation interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Source-gallery-only boundary

Reserved historical name `@brajesh31-dev/loveunseen-memory-constellation` v0.1.0; existing illustrated source remains unchanged. Exact original runtime embeds franchise character labels and the existing CSS hardcodes a source WebP, so this component is excluded from the strict new code-only candidate even if artwork is omitted. Do not redistribute source presets or assume an artwork-free archive resolves that boundary. The new selector declarations are source documentation only. No registry install or public npm submission offered.

## Host-specific constraints

Pin trims note, leaves fields intact and permits duplicates. Selecting motif alone does not pin. Filter count shown/total pinned distinct; Undo global LIFO regardless of date/filter. Failed pin sets status, valid pin/undo update it. Native disabled prevents empty Undo. No real diary, persistence or export. Held for named runtime and artwork link.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
