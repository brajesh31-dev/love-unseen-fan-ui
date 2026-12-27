# Picnic Checklist: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Check first item gives1/3 READY. Enter Paper note and Add gives1/4 READY. Add same label again gives1/5. Uncheck all gives0/5; added items remain.

## Exact native interaction walkthrough

1. Click `#items label:first-child input`. Expect `#summary` text = `1/3 READY`.
2. Fill `#item` to `Paper note`. Expect `#summary` text = `1/3 READY`.
3. Click `#add`. Expect `#summary` text = `1/4 READY`; `#items input` count = `4`.
4. Click `#add`. Expect `#summary` text = `1/5 READY`.
5. Click `#reset`. Expect `#summary` text = `0/5 READY`; `#items input:checked` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Add does not clear field; blanks ignored, duplicates accepted. Reset toggles done only. Progress max Math.max(1,length) safe for original nonempty list. No scheduling, real invitation, inventory or export.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
