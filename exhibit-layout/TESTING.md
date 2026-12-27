# Testing Exhibit Layout

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test exhibit-layout/tests/contract.test.cjs
TEST_ONLY=exhibit-layout node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. named `1 · Empty` → `#summary` text `1/4 STATIONS`.
2. named `2 · Empty` → `#summary` text `1/4 STATIONS`.
3. select `#station` with `Books` → `#summary` text `1/4 STATIONS`.
4. named `2 · Prints` → `#summary` text `1/4 STATIONS`.
5. select `#station` with `Empty` → `#summary` text `1/4 STATIONS`.
6. named `2 · Books` → `#summary` text `0/4 STATIONS`.

Generated native buttons include ordinal and displayed station label; redraw lacks explicit focus restore.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
