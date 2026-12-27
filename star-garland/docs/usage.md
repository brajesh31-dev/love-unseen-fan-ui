# Star Garland: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default six alternating star/moon. Select Moon and cloud, first glyph crescent second cloud; set count7 for7 MOTIFS. Choose Star only, seven repeated star glyphs. Reload defaults.

## Exact native interaction walkthrough

1. Select `#pattern` to `Moon and cloud`. Expect `#garland span:first-child` text = `☾`; `#garland span:nth-child(2)` text = `☁`.
2. Fill `#count` to `7`. Expect `#summary` text = `7 MOTIFS`; `#garland span` count = `7`.
3. Select `#pattern` to `Star only`. Expect `#garland span:first-child` text = `★`; `#garland span:last-child` text = `★`; `#garland span` count = `7`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Pattern deterministic, starts first pattern symbol at index0; odd count gives extra first symbol for pair patterns. Switching pattern preserves count and rebuilds all. No randomized sky, scientific observation, physical fabrication or download.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
