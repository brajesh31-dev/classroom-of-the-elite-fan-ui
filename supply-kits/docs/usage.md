# Supply Kits: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set kitsCount to10; 30 sheets and 20 cards, 50 total. Set paper5, then cards3: 50 sheets,30 cards,80 total. Reload resets range defaults.

## Exact native interaction walkthrough

1. Fill `#kitsCount` to `10`. Expect `#summary` text = `50 TOTAL ITEMS`; `#kits .card:first-child` text = `30 sheets`.
2. Fill `#paper` to `5`. Expect `#summary` text = `70 TOTAL ITEMS`.
3. Fill `#cards` to `3`. Expect `#summary` text = `80 TOTAL ITEMS`; `#kits .card:last-child` text = `30 cards`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Script directly reads range values and relies on host native bounds and step, not explicit runtime validation. Multiplications are counts, not physical weights, costs or packing capacity. Summary independent of illustrative imagery. No downloads, orders or external requests.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
