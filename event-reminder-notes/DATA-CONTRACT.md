# Data contract: Event Reminder Notes

Add trims note and requires nonempty native date. Stored {n,d} records are sorted by date string on every redraw; remove deletes the selected object, including among duplicate records.

| Selector | Derived output |
|---|---|
| `#notes` | sorted cards |
| `#summary` | NOTES count |

Same date and duplicate text are allowed; inputs remain populated after add. Blank values silently add nothing. No reminder scheduling, notifications, calendar, external alerts or persistence.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
