# Texture Caption: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose Ridges; existing description retained and caption starts Ridges. Set description Paper surface. (14 code units), summary14 CHARACTERS. Choose Waves, caption updated but count unchanged. Clear description0. No generated image.

## Exact native interaction walkthrough

1. Select `#motif` to `Ridges`. Expect `#texture` attribute = `Ridges`; `#texture` attribute = `Ridges decorative motif`.
2. Fill `#desc` to `Paper surface.`. Expect `#summary` text = `14 CHARACTERS`; `#caption` text = `Ridges · Paper surface.`.
3. Select `#motif` to `Waves`. Expect `#caption` text = `Waves · Paper surface.`; `#summary` text = `14 CHARACTERS`.
4. Fill `#desc` to ``. Expect `#summary` text = `0 CHARACTERS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selector changes decorative data attribute, CSS determines pattern, no physical sensing or fabrication. Description text might include spaces and Unicode units counted as JS length. Empty valid; caption still has motif and separator. No image download, metadata preservation or real accessibility claim.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
