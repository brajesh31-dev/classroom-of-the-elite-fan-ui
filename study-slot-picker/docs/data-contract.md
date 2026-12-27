# Study Slot Picker: actual DOM state and data contract

[Implementation](../study-slot-picker.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#clear` | button; no declared attributes | click: clear selected Set |

No native select options.

## Declared outputs

- `#summary` (span)
- `#slots` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed local half-hour sample slots at minutes 900–930,920–950,960–990,990–1020. Fixed conflict window is930–960. Strict interval overlap (start<other end and end>other start) excludes touching endpoints; the second slot overlaps fixed window and is disabled, while first, third and fourth are compatible. Private Set tracks selected indices; selected choices can always deselect. Clear removes all. No actual schedule, attendance or booking.

## Edge behavior

Candidate selection uses disabled guard at DOM layer; callback itself toggles without a second overlap check. Do not invoke disabled callbacks. Model has no timezone/date, location, room or personal data; no notifications. Fixed categories are decorative study names; nothing plays audio.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
