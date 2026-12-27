# Poster Scale: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose 3:2 and width75. The numeric output becomes 75 × 50.0 units. Choose 2:1 at the same width; height becomes 37.5 units. Reload to restore square and width60.

## Exact native interaction walkthrough

1. Select `#ratio` to `1.5`. Expect `#dims` text = `60 × 40.0 units`.
2. Fill `#width` to `75`. Expect `#dims` text = `75 × 50.0 units`.
3. Select `#ratio` to `2`. Expect `#dims` text = `75 × 37.5 units`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

CSS min-height:65px and content/padding may override visually ideal aspect ratio for narrow host widths; numeric model uses ratio only. Do not compare pixel height as actual measurement. Script listens native input on both controls; programmatic value assignment must dispatch it. No print or export.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
