# Memory Constellation: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Pin trims note, leaves fields intact and permits duplicates. Selecting motif alone does not pin. Filter count shown/total pinned distinct; Undo global LIFO regardless of date/filter. Failed pin sets status, valid pin/undo update it. Native disabled prevents empty Undo. No real diary, persistence or export. Held for named runtime and artwork link.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Use neutral note Paper card and existing fictional date, Pin gives1 SHOWN · 1 PINNED. Select filter Star while default motif Crescent, visible0 pinned1. Select All motifs, then Undo clears pinned. Never add real memories, names, dates or private details; no exporting or copying original portraits.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check memory-constellation/memory-constellation.js
node --test memory-constellation/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
