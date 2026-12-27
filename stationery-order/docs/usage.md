# Stationery Order: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Change notebook quantity to3 for42 fictional points, then set pencil to0 for36. Enter card quantity21 to see Choose quantities 0–20; restore4 to recover valid total.

## Exact native interaction walkthrough

1. Fill `#a` to `3`. Expect `#total` text = `42 fictional points`; `#order .card:first-child` text = `Notebook × 3 = 24`.
2. Fill `#b` to `0`. Expect `#total` text = `36 fictional points`.
3. Fill `#c` to `21`. Expect `#total` text = `Choose quantities 0–20`; `#order .card:last-child` text = `Card × 4 = 12`.
4. Fill `#c` to `4`. Expect `#total` text = `36 fictional points`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank field coerces to zero and is valid. Invalid number sets total prompt and returns before rerendering #order; prior item cards remain visible. These are model points not prices. Native field values are not normalized by script.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
