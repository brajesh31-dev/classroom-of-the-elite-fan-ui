# Room Seats: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Toggle Seat1 occupied from default eight seats, giving seven open. Select three rows, twelve seats and eleven open; toggle Seat12, then shrink to two rows and reopen three. The removed seat is open again. Reset opens all current seats.

## Exact native interaction walkthrough

1. Click `#seats button:first-child`. Expect `#summary` text = `7 OPEN`; `#seats button:first-child` attribute = `true`.
2. Select `#rows` to `3`. Expect `#seats button` count = `12`; `#summary` text = `11 OPEN`.
3. Click `#seats button:last-child`. Expect `#summary` text = `10 OPEN`.
4. Select `#rows` to `2`. Expect `#summary` text = `7 OPEN`.
5. Select `#rows` to `3`. Expect `#summary` text = `11 OPEN`; `#seats button:last-child` attribute = `false`.
6. Click `#reset`. Expect `#summary` text = `12 OPEN`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

The rows select listens change. Shrinking discards tail occupancy by setting array.length; growing cannot restore. No reserved state or capacity validation external to native select. Occupied choices remain enabled to toggle open. No personal records.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
