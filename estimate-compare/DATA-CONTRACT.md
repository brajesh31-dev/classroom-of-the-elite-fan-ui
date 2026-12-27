# Data contract: Estimate Compare

Two independent ranges update two native progress indicators capped at 150 and calculate absolute difference. Summary is EQUAL, A LOWER or B LOWER.

| Selector | Derived output |
|---|---|
| `#bars` | two cards with progress |
| `#difference` | absolute point difference |
| `#summary` | lower estimate or EQUAL |

No real price estimate, procurement, currency or recommendation. Equal values are explicitly handled; not a comparison across multiple hidden categories.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
