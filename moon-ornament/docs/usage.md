# Moon Ornament: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default Full, angle0, one circle in group. Choose Crescent, two circles. Set angle90, group transform rotates around decorative center; choose Half, one circle and one path. No new art or real sky measurement.

## Exact native interaction walkthrough

1. Select `#phase` to `Crescent`. Expect `#summary` text = `CRESCENT · 0°`; `#moon g circle` count = `2`.
2. Fill `#angle` to `90`. Expect `#summary` text = `CRESCENT · 90°`; `#moon g` attribute = `rotate(90 120 90)`.
3. Select `#phase` to `Half`. Expect `#summary` text = `HALF · 90°`; `#moon g path` count = `1`; `#moon g circle` count = `1`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Angle360 is a native endpoint with same orientation as0 but different summary. Overlays chosen by phase option only; no illumination calculation, date, time or actual astronomy. No download, navigation or calibration.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
