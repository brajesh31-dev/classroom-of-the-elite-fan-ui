# Stationery Order: actual DOM state and data contract

[Implementation](../stationery-order.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=number; min=0; max=20; value=2 | input: notebook count0–20 |
| `#b` | input; type=number; min=0; max=20; value=3 | input: pencil count0–20 |
| `#c` | input; type=number; min=0; max=20; value=4 | input: card count0–20 |

No native select options.

## Declared outputs

- `#summary` (span)
- `#order` (div)
- `#total` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Reads three native quantity fields as numbers with fixed fictional point weights8,2,3 for notebook, pencil, card. All must be whole 0–20; computes per-row products and dot-product total. Default quantities2,3,4 produce 34 fictional points. This is original arithmetic model only: no purchase, currency, actual inventory, payment or financial advice.

## Edge behavior

Blank field coerces to zero and is valid. Invalid number sets total prompt and returns before rerendering #order; prior item cards remain visible. These are model points not prices. Native field values are not normalized by script.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
