# Testing Invitation RSVP

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, image decode, overflow and page errors. From root with existing browser setup:

```sh
node --test invitation-rsvp/tests/contract.test.cjs
TEST_ONLY=invitation-rsvp node tools/test-components.cjs
```

The new static contract verifies exact runtime/artwork hashes, actual IDs/types and fixture structure without browser.

1. click `#save` → `#summary` text `1 ATTENDING`.
2. click `#save` → `#summary` text `1 ATTENDING`.
3. select `#reply` with `Maybe` → `#summary` text `1 ATTENDING`.
4. click `#save` → `#summary` text `0 ATTENDING`.

Native person/reply selects and explicit Record button. Attending count and reply text visible; no workflow or claim of real invitations.

New source-derived fixture expectations are not a hosted/browser pass. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
