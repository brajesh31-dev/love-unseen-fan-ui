# Testing Embossed Card

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test embossed-card/tests/contract.test.cjs
TEST_ONLY=embossed-card node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. named `Cell 1 blank` → `#summary` text `1 STAMPS`.
2. select `#motif` with `Erase` → `#summary` text `1 STAMPS`.
3. named `Cell 1 Star` → `#summary` text `0 STAMPS`.
4. click `#undo` → `#summary` text `1 STAMPS`.

Generated buttons named cell/current motif, selection redraw restores clicked cell focus; Undo disabled empty history.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
