# Room Seats: actual DOM state and data contract

[Implementation](../room-seats.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#rows` | select; no declared attributes | change: resize boolean array to 4 × rows |
| `#reset` | button; no declared attributes | click: open all in current row count |

- `#rows`: 2 (`2`), 3 (`3`), 4 (`4`)

## Declared outputs

- `#summary` (span)
- `#seats` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Array length is selected rows ×4. A seat click negates the indexed boolean and redraws all cards; summary is total minus truthy occupied values. Increasing rows appends unset/open entries; decreasing truncates tail values permanently, not saved separately. Reset empties model then reapplies current row count. No occupant identity, real seating or booking.

## Edge behavior

The rows select listens change. Shrinking discards tail occupancy by setting array.length; growing cannot restore. No reserved state or capacity validation external to native select. Occupied choices remain enabled to toggle open. No personal records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
