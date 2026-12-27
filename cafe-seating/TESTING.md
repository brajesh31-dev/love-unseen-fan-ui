# Testing Cafe Seating

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test cafe-seating/tests/contract.test.cjs
TEST_ONLY=cafe-seating node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. click `#book` → `#summary` text `2 SEATS HELD`.
2. click `#book` → `#status` text `Table cannot fit reservation`.
3. named `Release 0` → `#summary` text `0 SEATS HELD`.
4. select `#table` with `1` → `#summary` text `0 SEATS HELD`.
5. fill `#size` with `4` → `#summary` text `0 SEATS HELD`.
6. click `#book` → `#summary` text `4 SEATS HELD`.

Native table/size labels. Generated Release labels use zero-based index even though displayed table names are human-readable; inspect row context, redraw can lose focus.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
