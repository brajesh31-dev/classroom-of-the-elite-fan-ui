# Vocabulary Flips: actual DOM state and data contract

[Implementation](../vocabulary-flips.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#flip` | button; no declared attributes | click: toggle definition side |
| `#next` | button; no declared attributes | click: increment modulo4; term side |
| `#learn` | button; no declared attributes | click: add index to Set |
| `#reset` | button; no declared attributes | click: reset index, flip, Set |

No native select options.

## Declared outputs

- `#summary` (span)
- `#card` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed original term-definition pairs (Folio, Imprint, Margin, Index), current index0–3, flip boolean and learned-index Set. Flip toggles side and updates aria-pressed. Next cycles modulo4 and resets to term side, independently of learned flags. Mark learned adds current index idempotently. Reset clears Set, resets index and side. No grading, external educational or tracking service.

## Edge behavior

Mark learned can be activated without flipping, so count is user designation not a comprehension assessment. Next wraps all four not only unlearned. Reset fixed deck, no randomization or persistence. #status never changes. No personal learning record.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
