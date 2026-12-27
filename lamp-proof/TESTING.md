# Testing Lamp Proof

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test lamp-proof/tests/contract.test.cjs
TEST_ONLY=lamp-proof node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. fill `#light` with `255` → `#ratio` text `21.00:1`.
2. select `#ink` with `255` → `#ratio` text `1.00:1`.
3. select `#ink` with `0` → `#ratio` text `21.00:1`.

Labels and numerical contrast/status independent of color perception; test actual host separately.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
