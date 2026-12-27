# Testing Border Proof

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test border-proof/tests/contract.test.cjs
TEST_ONLY=border-proof node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. fill `#width` with `8` → `#summary` text `8 PX · SOLID`.
2. select `#style` with `double` → `#summary` text `8 PX · DOUBLE`.
3. fill `#color` with `#123456` → `#summary` text `8 PX · DOUBLE`.

Native range/select/color labels; numeric width/style available as text independently of color.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
