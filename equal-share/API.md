# Equal Share: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#points` | `HTMLInputElement` | input: 0–120, default 47 |
| `#groups` | `HTMLInputElement` | input: 2–8, default 4 |

| Selector | Derived output |
|---|---|
| `#shares` | project cards |
| `#remain` | unallocated remainder |
| `#summary` | whole quotient |

Whole fictional points are distributed as floor(points/groups) for each project and remainder points%groups. The card list has one entry per group.

### Boundary conditions

Zero points is valid, and 2–8 groups avoid division by zero within native range. No group assignment or real allocation is made.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](equal-share.js)
