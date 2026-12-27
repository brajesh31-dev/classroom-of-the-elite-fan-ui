# Data contract: Lecture Markers

Add trims note, stores topic and done=false. View filters All or topic; generated Complete/Reopen buttons toggle that record. Summary completed/visible counts is relative to current filter.

| Selector | Derived output |
|---|---|
| `#notes` | filtered cards |
| `#summary` | done/visible COMPLETE |

Duplicate titles allowed, blank text silently ignored. No delete, calendar, assessment or storage. Adding while another topic is filtered may yield no visible row.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
