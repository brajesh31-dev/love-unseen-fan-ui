# Testing Club Badges

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test club-badges/tests/contract.test.cjs
TEST_ONLY=club-badges node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. click `#assign` → `#summary` text `Art: 1 / Books: 0 / Music: 0`.
2. click `#assign` → `#summary` text `Art: 1 / Books: 0 / Music: 0`.
3. select `#badge` with `Books` → `#summary` text `Art: 1 / Books: 0 / Music: 0`.
4. click `#assign` → `#summary` text `Art: 0 / Books: 1 / Music: 0`.

Native selects and explicit Assign button; text category counts. Cards static, no real distribution or communication.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
