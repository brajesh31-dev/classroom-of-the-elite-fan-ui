# Program Fold: actual DOM state and data contract

[Implementation](../program-fold.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#panels` | select; no declared attributes | change: select 2,3,4 |
| `#shade` | select; no declared attributes | change: select allowed decorative fill |

- `#panels`: 2 (`2`), 3 (`3`), 4 (`4`)
- `#shade`: Cream (`#fff9eb`), Rose (`#dfc3bc`), Brass (`#ead8a7`)

## Declared outputs

- `#summary` (span)
- `#fold` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native selects set number of abstract equal panels 2–4 and rectangle fill. Renderer replaces SVG children with a fixed rect 220×140 at (10,20) then n−1 vertical dashed lines from y20 to160 at x=10+220*i/n. Summary counts panels and guides. This schematic is decorative coordinates only; no real manufacturing or fold sequence.

## Edge behavior

Lines show divisions, not mountain/valley direction, physical crease allowance, or dimensions. The division count is rect intervals rather than number of SVG nodes. Selected color changes only rectangle; geometry unchanged. Keep viewBox and text beside graphic.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
