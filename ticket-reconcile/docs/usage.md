# Ticket Reconcile: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Change stock to120 →90 LEFT. Set issued40 →85 LEFT. Enter returned41 to invalidate and clear cards. Restore returned5 →85 LEFT. No actual receipt or ticket issuance.

## Exact native interaction walkthrough

1. Fill `#stock` to `120`. Expect `#summary` text = `90 LEFT`.
2. Fill `#issued` to `40`. Expect `#summary` text = `85 LEFT`.
3. Fill `#returned` to `41`. Expect `#summary` text = `INVALID COUNTS`; `#counts .card` count = `0`.
4. Fill `#returned` to `5`. Expect `#summary` text = `85 LEFT`; `#counts .card` count = `2`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank issued/returned is numeric zero and can be valid; blank stock zero is invalid. Bounds nested in original equations are enforced, not merely input max. Actual stock cannot be queried or reserved, exported or attached to real visitor identity.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
