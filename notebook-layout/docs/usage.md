# Notebook Layout: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default80% · 1.6 LINE. Set width60, summary60% · 1.6 LINE. Set spacing20, summary60% · 2.0 LINE. Set width100 to restore full available width. Reload sample.

## Exact native interaction walkthrough

1. Fill `#width` to `60`. Expect `#summary` text = `60% · 1.6 LINE`.
2. Fill `#spacing` to `20`. Expect `#summary` text = `60% · 2.0 LINE`.
3. Fill `#width` to `100`. Expect `#summary` text = `100% · 2.0 LINE`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Spacing is unitless line-height relative to computed font size, not px. Width percentage depends on parent layout/borders; summary requested width, not measured text or printable page. No actual document publication or file output.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
