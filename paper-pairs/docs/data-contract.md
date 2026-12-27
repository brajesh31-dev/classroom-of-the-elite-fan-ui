# Paper Pairs: actual DOM state and data contract

[Implementation](../paper-pairs.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary open indices |
| `#reset` | button; no declared attributes | click: clear open and done; fixed deck restored |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pairs` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

An eight-entry fixed motif deck is arranged 4×2. Private open and done arrays hold card indices. Selecting an enabled hidden card appends its index; when two match, both move into done and open empties. Otherwise the two remain visible and all eight buttons become disabled until Hide unmatched cards. Matched indices are retained until Reset. Summary is done.length / 2 over four; there is no move counter or timer.

## Edge behavior

The first reveal also enables Hide, allowing a single unmatched pick to be concealed. A mismatch does not clear automatically and cannot be resolved by starting another card; use Hide. Do not programmatically re-enable disabled buttons because the private handler assumes a valid pick. Reset is fixed, not shuffle.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
