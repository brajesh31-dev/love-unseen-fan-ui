# Memory Constellation: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Use neutral note Paper card and existing fictional date, Pin gives1 SHOWN · 1 PINNED. Select filter Star while default motif Crescent, visible0 pinned1. Select All motifs, then Undo clears pinned. Never add real memories, names, dates or private details; no exporting or copying original portraits.

## Exact native interaction walkthrough

1. Fill `#note` to `Paper card`. Expect `#summary` text = `0 SHOWN · 0 PINNED`.
2. Click `#save`. Expect `#summary` text = `1 SHOWN · 1 PINNED`; `#timeline .memory p` text = `Paper card`.
3. Select `#filter` to `Star`. Expect `#summary` text = `0 SHOWN · 1 PINNED`; `#timeline .memory` count = `0`.
4. Select `#filter` to `All motifs`. Expect `#summary` text = `1 SHOWN · 1 PINNED`.
5. Click `#undo`. Expect `#summary` text = `0 SHOWN · 0 PINNED`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Pin trims note, leaves fields intact and permits duplicates. Selecting motif alone does not pin. Filter count shown/total pinned distinct; Undo global LIFO regardless of date/filter. Failed pin sets status, valid pin/undo update it. Native disabled prevents empty Undo. No real diary, persistence or export. Held for named runtime and artwork link.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
