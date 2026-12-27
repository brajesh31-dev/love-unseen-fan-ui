# Postcard Puzzle: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click tile1 nonadjacent:0 MOVES. Click last tile8:SOLVED. Click tile8 now adjacent back, summary2 MOVES. Undo restores SOLVED, Undo again initial0 MOVES. Reset restores sample.

## Exact native interaction walkthrough

1. Click `#tiles button:first-child`. Expect `#summary` text = `0 MOVES`; `#undo` disabled = `True`.
2. Click `#tiles button:last-child`. Expect `#summary` text = `SOLVED`; `#undo` disabled = `False`.
3. Click `#tiles button:nth-child(8)`. Expect `#summary` text = `2 MOVES`.
4. Click `#undo`. Expect `#summary` text = `SOLVED`.
5. Click `#undo`. Expect `#summary` text = `0 MOVES`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

History increments legal moves only. Solved board is editable, not locked. Blank guard native only; adjacency checked in handler. No randomized deck or external scoring. Reset restores same one-move fixed sample. No export.

This is a fictional independent stationery and campus decoration interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
