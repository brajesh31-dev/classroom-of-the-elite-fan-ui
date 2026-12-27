# Print Quantity: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Change pages to7 while copies20 and duplex checked; expect80 sheets and 4 sheets per copy. Toggle Duplex off for140 sheets. Enter pages0 for Check whole numbers, then restore7 to return valid output.

## Exact native interaction walkthrough

1. Fill `#pages` to `7`. Expect `#sheets` text = `80 sheets`; `#stack` text = `4 sheets per copy · 20 copies`.
2. Click `#duplex`. Expect `#sheets` text = `140 sheets`.
3. Fill `#pages` to `0`. Expect `#sheets` text = `Check whole numbers`; `#stack` text = `7 sheets per copy · 20 copies`.
4. Fill `#pages` to `7`. Expect `#sheets` text = `140 sheets`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Empty numeric input becomes zero and is invalid here. Invalid branch changes #sheets only and leaves previous #stack alive, so interpret its details only after valid result. The calculation is per-copy count only, not actual printer configuration or paper handling advice.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
