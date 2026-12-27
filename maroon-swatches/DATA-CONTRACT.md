# Data contract: Maroon Swatches

Two native color values and one 0–100 split drive a hard-stop linear-gradient with left share from zero to split and right from split to 100. Ratio reports complementary percentages; summary uppercases both hex strings.

| Selector | Derived output |
|---|---|
| `#swatch` | inline CSS hard-stop gradient |
| `#ratio` | complementary shares |
| `#summary` | uppercase color hex values |

At either endpoint one color occupies the whole sample. Equal colors make the division invisible though ratio remains exact. Not a blending, contrast certification or physical ink system.

### Data lifecycle

Source state stays within the current script closure or derives directly from the native current value. No localStorage, backend, real student identity, uploaded records or remote request exists in this chapter. The common helper may define Blob download, but only an actually wired action can invoke it; do not infer an export function from helper presence. User-entered values are literal text, not HTML markup. Reload clears ephemeral data and resets the markup defaults.

[Exact source contract](contracts/component.json) records the baseline file digests and selectors; [type-only interfaces](types/component.d.ts) describe observed data rather than an exported runtime class. [Scenario](tests/fixtures/scenario.json) records a deterministic expectation for native events.
