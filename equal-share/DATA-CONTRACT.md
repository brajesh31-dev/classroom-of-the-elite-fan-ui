# Data contract: Equal Share

Whole fictional points are distributed as floor(points/groups) for each project and remainder points%groups. The card list has one entry per group.

| Selector | Derived output |
|---|---|
| `#shares` | project cards |
| `#remain` | unallocated remainder |
| `#summary` | whole quotient |

Zero points is valid, and 2–8 groups avoid division by zero within native range. No group assignment or real allocation is made.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
