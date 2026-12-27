# Testing Envelope Fold

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test envelope-fold/tests/contract.test.cjs
TEST_ONLY=envelope-fold node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. fill `#width` with `200` → `#summary` text `200 × 100 · FLAP 60`.
2. fill `#height` with `90` → `#summary` text `200 × 100 · FLAP 90`.
3. fill `#height` with `20` → `#summary` text `200 × 100 · FLAP 20`.

Native labelled ranges, text dimensions supplement diagram.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
