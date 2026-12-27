# Ticket Reconcile: actual DOM state and data contract

[Implementation](../ticket-reconcile.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#stock` | input; type=number; min=1; max=300; value=100 | input: whole1–300 |
| `#issued` | input; type=number; min=0; max=300; value=35 | input: whole0–stock |
| `#returned` | input; type=number; min=0; max=300; value=5 | input: whole0–issued |

No native select options.

## Declared outputs

- `#summary` (span)
- `#counts` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three count inputs S stock, I issued and R returned; validates whole nonnegative numbers, 1≤S≤300, I≤S, R≤I. Net issued I−R; stock left S−I+R. Default100,35,5 yields30 net and70 left. Valid output conserves total. Invalid clears count cards, summary INVALID COUNTS. Fictional arithmetic only, not actual event admissions or inventory.

## Edge behavior

Blank issued/returned is numeric zero and can be valid; blank stock zero is invalid. Bounds nested in original equations are enforced, not merely input max. Actual stock cannot be queried or reserved, exported or attached to real visitor identity.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
