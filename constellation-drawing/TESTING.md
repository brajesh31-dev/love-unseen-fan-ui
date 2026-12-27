# Testing Constellation Drawing

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test constellation-drawing/tests/contract.test.cjs
TEST_ONLY=constellation-drawing node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. named `Star 1` → `#summary` text `1 POINTS`.
2. named `Star 1` → `#summary` text `2 POINTS`.
3. named `Star 2` → `#summary` text `3 POINTS`.
4. click `#undo` → `#summary` text `2 POINTS`.
5. click `#clear` → `#summary` text `0 POINTS`.

Persistent native point buttons named Star 1–5, summary counts selections; SVG is decorative.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
