# Postcard Puzzle

![Original fan-inspired decorative folio illustration](assets/postcard-puzzle.webp)

Solve a three-by-three sliding paper postcard motif puzzle; undo moves or reset.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Fixed 3×3 sliding puzzle initial sequence1,2,3,4,5,6,7,0,8. Blank native disabled; other tiles all enabled even nonadjacent, handler checks Manhattan adjacency and ignores invalid clicks without snapshot. Legal move stores old board and swaps blank; solved summary exact sequence1…8,0. Solved state still permits legal moves. Undo restores previous board; Reset fixed initial clears history.

## Worked interaction

Click tile1 nonadjacent:0 MOVES. Click last tile8:SOLVED. Click tile8 now adjacent back, summary2 MOVES. Undo restores SOLVED, Undo again initial0 MOVES. Reset restores sample.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](postcard-puzzle.js), [stylesheet](postcard-puzzle.css) and its source illustration path. This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/loveunseen-postcard-puzzle@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/loveunseen-postcard-puzzle@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
