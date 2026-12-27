# Paper Pairs: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

The first reveal also enables Hide, allowing a single unmatched pick to be concealed. A mismatch does not clear automatically and cannot be resolved by starting another card; use Hide. Do not programmatically re-enable disabled buttons because the private handler assumes a valid pick. Reset is fixed, not shuffle.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Activate Pattern 1 then Pattern 6 for a match; summary becomes 1/4 MATCHED. Select Pattern 2 then Pattern 3 to create a mismatch. Hide unmatched cards conceals those two while retaining the first match. Reset restores eight unrevealed cards in the same order.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check paper-pairs/paper-pairs.js
node --test paper-pairs/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
