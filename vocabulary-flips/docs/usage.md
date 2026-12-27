# Vocabulary Flips: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Flip initial Folio to reveal its definition. Mark learned twice: summary remains1/4 LEARNED. Next shows Imprint on term side, then mark learned gives2/4. Reset returns Folio and zero learned.

## Exact native interaction walkthrough

1. Click `#flip`. Expect `#card` text = `A sheet folded once`; `#flip` attribute = `true`.
2. Click `#learn`. Expect `#summary` text = `1/4 LEARNED`.
3. Click `#learn`. Expect `#summary` text = `1/4 LEARNED`.
4. Click `#next`. Expect `#card` text = `Imprint`; `#flip` attribute = `false`.
5. Click `#learn`. Expect `#summary` text = `2/4 LEARNED`.
6. Click `#reset`. Expect `#summary` text = `0/4 LEARNED`; `#card` text = `Folio`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Mark learned can be activated without flipping, so count is user designation not a comprehension assessment. Next wraps all four not only unlearned. Reset fixed deck, no randomization or persistence. #status never changes. No personal learning record.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
