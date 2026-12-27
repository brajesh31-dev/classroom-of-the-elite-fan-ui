# Print Quantity: actual DOM state and data contract

[Implementation](../print-quantity.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#pages` | input; type=number; min=1; max=40; value=5 | input: validated whole pages |
| `#copies` | input; type=number; min=1; max=200; value=20 | input: validated whole copies |
| `#duplex` | input; type=checkbox; checked=None | input: checked ceil per copy |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sheets` (p)
- `#stack` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Reads page count and copies with unary plus, requires whole pages1–40 and copies1–200. With double-sided checked, per-copy sheets = ceil(pages/2); otherwise pages. Total is per-copy times copies, so odd pages are rounded before multiplying. Default5 pages ×20 copies double-sided gives60 sheets. No printing, actual supplies or imposition service.

## Edge behavior

Empty numeric input becomes zero and is invalid here. Invalid branch changes #sheets only and leaves previous #stack alive, so interpret its details only after valid result. The calculation is per-copy count only, not actual printer configuration or paper handling advice.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
