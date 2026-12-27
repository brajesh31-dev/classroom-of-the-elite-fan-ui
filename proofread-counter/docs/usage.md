# Proofread Counter: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Replace text with two lines: "Paper desk" then "Brass grid". Four tokens, 21 code points including newline, two lines. Clear for all zero; Reset text restores A quiet classroom. and three tokens.

## Exact native interaction walkthrough

1. Fill `#text` to `Paper desk
Brass grid`. Expect `#metrics .card:nth-child(1)` text = `Words · 4`; `#metrics .card:nth-child(2)` text = `Characters · 21`; `#metrics .card:nth-child(3)` text = `Lines · 2`.
2. Fill `#text` to ``. Expect `#metrics .card:nth-child(1)` text = `Words · 0`; `#metrics .card:nth-child(2)` text = `Characters · 0`; `#metrics .card:nth-child(3)` text = `Lines · 0`.
3. Click `#reset`. Expect `#preview` text = `A quiet classroom.`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Whitespace-only nonempty text has zero words but nonzero characters and at least one line. Trailing newline counts an additional line. Native maxlength500 concerns UTF-16 editing units, while model counts code points. Do not claim Unicode grapheme segmentation or linguistic word detection.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
