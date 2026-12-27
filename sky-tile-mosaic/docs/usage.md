# Sky Tile Mosaic: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default Indigo; click first tile, Indigo1. Choose Rose, click second: Indigo1/Rose1. Paint first with Rose: Indigo0/Rose2. Clear all gives0 each. No real mosaic creation.

## Exact native interaction walkthrough

1. Click `#mosaic button:first-child`. Expect `#summary` text = `Indigo: 1 / Rose: 0 / Pearl: 0`.
2. Select `#shade` to `Rose`. Expect `#summary` text = `Indigo: 1 / Rose: 0 / Pearl: 0`.
3. Click `#mosaic button:nth-child(2)`. Expect `#summary` text = `Indigo: 1 / Rose: 1 / Pearl: 0`.
4. Click `#mosaic button:first-child`. Expect `#summary` text = `Indigo: 0 / Rose: 2 / Pearl: 0`.
5. Click `#clear`. Expect `#summary` text = `Indigo: 0 / Rose: 0 / Pearl: 0`; `#mosaic button:first-child` attribute = `Tile 1 empty`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No eraser per-cell, only repaint or Clear all. Repainting same tile same shade leaves count unchanged; not undo. Clear does not reset selected color. No real tile fitting or sky observation, no file output.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
