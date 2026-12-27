# Timetable Overlap: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set B start14:00; touching endpoint gives0 min. Set B start13:30 for30 min. Set B end13:00, before B start, to get Check times. Restore B end15:00 for30 min.

## Exact native interaction walkthrough

1. Fill `#c` to `14:00`. Expect `#result` text = `0 min overlap`.
2. Fill `#c` to `13:30`. Expect `#result` text = `30 min overlap`.
3. Fill `#d` to `13:00`. Expect `#result` text = `Check times`; `#timeline .bar` count = `2`.
4. Fill `#d` to `15:00`. Expect `#result` text = `30 min overlap`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank time yields nonfinite minute because missing minute portion. Reversed intervals invalid; equal endpoints allowed and zero overlap. No dates, DST, timezone, buffering, appointment or safety planning. Invalid path leaves previous timeline nodes unchanged. Test valid restoration.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
