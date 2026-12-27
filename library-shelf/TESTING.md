# Testing Library Shelf

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test library-shelf/tests/contract.test.cjs
TEST_ONLY=library-shelf node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. named `Mark read Blue Night` → `#summary` text `1/4 READ`.
2. select `#genre` with `Art` → `#summary` text `1/4 READ`.
3. press `#unread` with `Space` → `#summary` text `1/4 READ`.
4. named `Mark read Sky Prints` → `#summary` text `2/4 READ`.

Native filter selection/checkbox, generated names include title and mark state. Filter may hide focused button after redraw; Tab onward.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
