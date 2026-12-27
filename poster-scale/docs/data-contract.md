# Poster Scale: actual DOM state and data contract

[Implementation](../poster-scale.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#ratio` | select; no declared attributes | input: choose width/height ratio |
| `#width` | input; type=range; min=20; max=100; value=60 | input: select relative percentage width |

- `#ratio`: Square (`1`), 3:2 (`1.5`), 2:1 (`2`)

## Declared outputs

- `#summary` (span)
- `#poster` (div)
- `#dims` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native width range 20–100 stores percentage of available host width, default60. Ratio select values 1,1.5,2 represent width divided by height. The script sets poster style.width to percentage and style.aspectRatio to ratio, while #dims displays w and w/r rounded to one decimal in model units. This is a responsive design illustration, not physical dimensions or output resolution.

## Edge behavior

CSS min-height:65px and content/padding may override visually ideal aspect ratio for narrow host widths; numeric model uses ratio only. Do not compare pixel height as actual measurement. Script listens native input on both controls; programmatic value assignment must dispatch it. No print or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
