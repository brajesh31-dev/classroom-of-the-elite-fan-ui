# Data contract: Club Emblem

Select Circle, Diamond or Square, a native color and up to three initial characters. Redraw replaces the SVG shape and a centered text node; text is uppercased and inserted through textContent.

| Selector | Derived output |
|---|---|
| `#badge` | shape element + SVG text |
| `#summary` | uppercase shape and initials |

Blank initials are permitted; Unicode uppercase may grow beyond three code units, so maxlength is not a rendered-width guarantee. No official emblem validation or export.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
