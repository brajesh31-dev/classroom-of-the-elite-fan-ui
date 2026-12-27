# Estimate Compare: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#a` | `HTMLInputElement` | input: 0–150, default 70 |
| `#b` | `HTMLInputElement` | input: 0–150, default 85 |

| Selector | Derived output |
|---|---|
| `#bars` | two cards with progress |
| `#difference` | absolute point difference |
| `#summary` | lower estimate or EQUAL |

Two independent ranges update two native progress indicators capped at 150 and calculate absolute difference. Summary is EQUAL, A LOWER or B LOWER.

### Boundary conditions

No real price estimate, procurement, currency or recommendation. Equal values are explicitly handled; not a comparison across multiple hidden categories.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](estimate-compare.js)
