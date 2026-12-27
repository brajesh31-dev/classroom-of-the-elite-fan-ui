# Data contract: Catalog Index

Filters four fixed title/author/code tuples by case-insensitive substring of their joined fields, then sorts by title or code using localeCompare. Each match becomes one card.

| Selector | Derived output |
|---|---|
| `#catalog` | ordered matching cards |
| `#summary` | BOOKS count |

Search is not trimmed; whitespace can match literal spaces or yield zero. Code search works even though introductory text mentions title/author. No records can be created or edited.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
