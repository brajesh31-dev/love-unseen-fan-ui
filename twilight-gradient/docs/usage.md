# Twilight Gradient: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Initial string linear-gradient(90deg, #253453, #eab0c4). Set angle180 then first color #ffffff; exact CSS string updates. Set angle360; display contains360deg. Reload defaults. No external copying or file output.

## Exact native interaction walkthrough

1. Fill `#angle` to `180`. Expect `#css` text = `linear-gradient(180deg, #253453, #eab0c4)`.
2. Fill `#a` to `#ffffff`. Expect `#css` text = `linear-gradient(180deg, #ffffff, #eab0c4)`.
3. Fill `#angle` to `360`. Expect `#css` text = `linear-gradient(360deg, #ffffff, #eab0c4)`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

String is source CSS declaration value not actual computed style serialization; browser may normalize color strings if reading computed style. No physical twilight/light prediction, real location, colorimeter, material guidance or download.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
