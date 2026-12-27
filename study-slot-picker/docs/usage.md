# Study Slot Picker: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Initially second choice is disabled. Toggle first; summary 1 SELECTED. Select fourth then third: both touch at 16:30 and are allowed together. Summary 3 SELECTED. Clear returns 0 and still disables the second choice.

## Exact native interaction walkthrough

1. Click `#slots button:first-child`. Expect `#summary` text = `1 SELECTED`; `#slots button:first-child` attribute = `true`.
2. Click `#slots button:nth-child(4)`. Expect `#summary` text = `2 SELECTED`.
3. Click `#slots button:nth-child(3)`. Expect `#summary` text = `3 SELECTED`; `#slots button:nth-child(3)` attribute = `true`.
4. Click `#clear`. Expect `#summary` text = `0 SELECTED`; `#slots button:nth-child(2)` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Candidate selection uses disabled guard at DOM layer; callback itself toggles without a second overlap check. Do not invoke disabled callbacks. Model has no timezone/date, location, room or personal data; no notifications. Fixed categories are decorative study names; nothing plays audio.

This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
