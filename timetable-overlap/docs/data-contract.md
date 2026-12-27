# Timetable Overlap: actual DOM state and data contract

[Implementation](../timetable-overlap.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=time; value=13:00 | input: interval A start |
| `#b` | input; type=time; value=14:00 | input: interval A end |
| `#c` | input; type=time; value=13:45 | input: interval B start |
| `#d` | input; type=time; value=15:00 | input: interval B end |

No native select options.

## Declared outputs

- `#summary` (span)
- `#timeline` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Converts each native same-day HH:MM to minutes after midnight. Requires all finite and ends not earlier than starts; zero-width intervals accepted. Overlap equals max(0,min(endA,endB)−max(startA,startB)). Defaults13:00–14:00 and13:45–15:00 overlap15 min. Two bars render offset=start/1440 and width=duration/1440 percent. No actual event, calendar, overnight, timezone or travel plan.

## Edge behavior

Blank time yields nonfinite minute because missing minute portion. Reversed intervals invalid; equal endpoints allowed and zero overlap. No dates, DST, timezone, buffering, appointment or safety planning. Invalid path leaves previous timeline nodes unchanged. Test valid restoration.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
