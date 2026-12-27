# Testing Conversation Deck

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test conversation-deck/tests/contract.test.cjs
TEST_ONLY=conversation-deck node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. click `#skip` → `#summary` text `0/4 COMPLETE`.
2. click `#done` → `#summary` text `1/4 COMPLETE`.
3. click `#skip` → `#summary` text `1/4 COMPLETE`.
4. click `#reset` → `#summary` text `0/4 COMPLETE`.

Native Complete/Next/Reset; prompt text and completion count. No input for personal responses.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
