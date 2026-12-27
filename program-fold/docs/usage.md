# Program Fold: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Select three panels, read 3 PANELS · 2 GUIDES, then four for three guides. Choose Rose; the rect fill changes while guide count stays three. Reload for initial cream and two panels.

## Exact native interaction walkthrough

1. Select `#panels` to `3`. Expect `#summary` text = `3 PANELS · 2 GUIDES`; `#fold line` count = `2`.
2. Select `#panels` to `4`. Expect `#summary` text = `4 PANELS · 3 GUIDES`; `#fold line` count = `3`.
3. Select `#shade` to `#dfc3bc`. Expect `#fold rect` attribute = `#dfc3bc`; `#fold line` count = `3`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Lines show divisions, not mountain/valley direction, physical crease allowance, or dimensions. The division count is rect intervals rather than number of SVG nodes. Selected color changes only rectangle; geometry unchanged. Keep viewBox and text beside graphic.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
