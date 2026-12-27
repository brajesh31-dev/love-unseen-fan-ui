# Testing Envelope Index

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test envelope-index/tests/contract.test.cjs
TEST_ONLY=envelope-index node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `1 SLIPS`.
2. select `#view` with `Friends` → `#summary` text `0 SLIPS`.
3. select `#view` with `All` → `#summary` text `1 SLIPS`.
4. named `Delete Campus cafe` → `#summary` text `0 SLIPS`.

Native folder/view and title labels; generated Delete names may repeat, use row context. Redraw can lose focus.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
