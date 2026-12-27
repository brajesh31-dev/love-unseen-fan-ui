# Ribbon Palette: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Append default Rose; choose Sky and append second. Move row2 upward; Sky now first. Undo returns Rose first. Undo again removes latest addition, one ribbon remains. No physical material.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#summary` text = `1 RIBBONS`; `#ribbons .row:first-child button` disabled = `True`.
2. Select `#ribbon` to `Sky`. Expect `#summary` text = `1 RIBBONS`.
3. Click `#add`. Expect `#summary` text = `2 RIBBONS`.
4. Click `#ribbons .row:nth-child(2) button`. Expect `#ribbons .row:first-child .swatch` text = `Sky`.
5. Click `#undo`. Expect `#ribbons .row:first-child .swatch` text = `Rose`.
6. Click `#undo`. Expect `#summary` text = `1 RIBBONS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Choice change alone does not append. Native disabled is raw callback guard for first-row move and empty Undo; do not bypass. Every append/move snapshot, Undo does not restore selector. No actual physical ribbon production or export.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
