# Expense Slips: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#item` | `HTMLInputElement` | click Add reads trimmed name maxlength 40 |
| `#points` | `HTMLInputElement` | click Add reads integer 1–200 |
| `#add` | `HTMLButtonElement` | click: append valid record |
| `#slips` | `HTMLDivElement` | generated Remove buttons |

| Selector | Derived output |
|---|---|
| `#slips` | ordered rows |
| `#summary` | sum of fictional points |

Add reads trimmed item and numeric value; only nonempty item and integer points 1–200 append a record. Redraw totals all records, and Remove splices selected index.

### Boundary conditions

Blank, fractional, negative or above-200 points silently append nothing; duplicates allowed, inputs retained. Fictional points only, not money, receipts or budget authorization.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](expense-slips.js)
