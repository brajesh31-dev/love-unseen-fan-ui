# Postcard Composer: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Use recipient Paper friend, message Paper note. =11 characters. Set message two neutral lines Paper and Card for10 characters including newline. Choose Rose shade; count unchanged. Clear message →0 CHARS. Do not enter real recipient or private text.

## Exact native interaction walkthrough

1. Fill `#recipient` to `Paper friend`. Expect `#to` text = `Paper friend`.
2. Fill `#message` to `Paper note.`. Expect `#summary` text = `11 CHARS`; `#body` text = `Paper note.`.
3. Fill `#message` to `Paper
Card`. Expect `#summary` text = `10 CHARS`.
4. Select `#shade` to `#f3dce7`. Expect `#summary` text = `10 CHARS`.
5. Fill `#message` to ``. Expect `#summary` text = `0 CHARS`; `#body` text = ``.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native maxlength bounds ordinary editing; JS count UTF-16 (some Unicode visible graphemes count multiple). Title/recipient not included in count. Empty message allowed. Existing optional plaintext download contains only local entered text; no actual output created or message sent.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
