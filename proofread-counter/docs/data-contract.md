# Proofread Counter: actual DOM state and data contract

[Implementation](../proofread-counter.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#text` | textarea; maxlength=500 | input: mirror text and count |
| `#reset` | button; no declared attributes | click: restore original sample |

No native select options.

## Declared outputs

- `#summary` (span)
- `#metrics` (div)
- `#preview` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Input string is copied verbatim to #preview using textContent. Word count is trimmed whitespace-delimited tokens; character count uses Array.from(s).length (Unicode code points, not graphemes or bytes). Line count is 0 for empty, otherwise split on newline. Runtime reconstructs exactly three cards in Words, Characters, Lines order. No semantic proofreading, grading, persistence or external processing.

## Edge behavior

Whitespace-only nonempty text has zero words but nonzero characters and at least one line. Trailing newline counts an additional line. Native maxlength500 concerns UTF-16 editing units, while model counts code points. Do not claim Unicode grapheme segmentation or linguistic word detection.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
