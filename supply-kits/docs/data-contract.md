# Supply Kits: actual DOM state and data contract

[Implementation](../supply-kits.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#kitsCount` | input; type=range; min=1; max=20; value=5 | input: 1–20 kits |
| `#paper` | input; type=range; min=1; max=10; value=3 | input: 1–10 sheets per kit |
| `#cards` | input; type=range; min=1; max=10; value=2 | input: 1–10 cards per kit |

No native select options.

## Declared outputs

- `#summary` (span)
- `#kits` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three native ranges supply group/kit count n1–20, sheet count p1–10, card count c1–10. Two item rows compute n*p sheets and n*c cards; aggregate n*(p+c) items. Default5,3,2 gives15 sheets,10 cards,25 total. This is a mock arithmetic model not real supply ordering or craft procedure.

## Edge behavior

Script directly reads range values and relies on host native bounds and step, not explicit runtime validation. Multiplications are counts, not physical weights, costs or packing capacity. Summary independent of illustrative imagery. No downloads, orders or external requests.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
