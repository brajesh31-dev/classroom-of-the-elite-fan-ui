# Proofread Counter: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Whitespace-only nonempty text has zero words but nonzero characters and at least one line. Trailing newline counts an additional line. Native maxlength500 concerns UTF-16 editing units, while model counts code points. Do not claim Unicode grapheme segmentation or linguistic word detection.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Replace text with two lines: "Paper desk" then "Brass grid". Four tokens, 21 code points including newline, two lines. Clear for all zero; Reset text restores A quiet classroom. and three tokens.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check proofread-counter/proofread-counter.js
node --test proofread-counter/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
