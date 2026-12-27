# Data contract: Brochure Columns

Native select and range input update the mock brochure inline CSS columnCount and columnGap on every input, including initialization. Existing paragraph text is not changed.

| Selector | Derived output |
|---|---|
| `#brochure` | inline columnCount and columnGap |
| `#summary` | column/gutter text |

One column still stores a gutter value even when no inter-column gap is visible. Actual CSS reflow is width-dependent; not a print pagination engine.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
