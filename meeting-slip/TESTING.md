# Testing Meeting Slip

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test meeting-slip/tests/contract.test.cjs
TEST_ONLY=meeting-slip node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. fill `#c` with `18:30` → `#overlap` text `0 min overlap`.
2. fill `#d` with `18:00` → `#overlap` text `Check windows`.
3. fill `#d` with `19:00` → `#overlap` text `0 min overlap`.

Native start/end labels, overlap and each duration textual; invalid readout distinct from duration cards.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
