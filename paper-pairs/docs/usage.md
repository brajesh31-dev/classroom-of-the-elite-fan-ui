# Paper Pairs: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Activate Pattern 1 then Pattern 6 for a match; summary becomes 1/4 MATCHED. Select Pattern 2 then Pattern 3 to create a mismatch. Hide unmatched cards conceals those two while retaining the first match. Reset restores eight unrevealed cards in the same order.

## Exact native interaction walkthrough

1. Click `#pairs button:nth-child(1)`. Expect `#pairs button:nth-child(1)` disabled = `True`; `#hide` disabled = `False`.
2. Click `#pairs button:nth-child(6)`. Expect `#summary` text = `1/4 MATCHED`; `#hide` disabled = `True`.
3. Click `#pairs button:nth-child(2)`. Expect `#hide` disabled = `False`.
4. Click `#pairs button:nth-child(3)`. Expect `#pairs button:disabled` count = `8`.
5. Click `#hide`. Expect `#summary` text = `1/4 MATCHED`; `#pairs button:disabled` count = `2`.
6. Click `#reset`. Expect `#summary` text = `0/4 MATCHED`; `#pairs button:disabled` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

The first reveal also enables Hide, allowing a single unmatched pick to be concealed. A mismatch does not clear automatically and cannot be resolved by starting another card; use Hide. Do not programmatically re-enable disabled buttons because the private handler assumes a valid pick. Reset is fixed, not shuffle.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
