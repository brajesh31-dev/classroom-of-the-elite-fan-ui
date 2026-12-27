# Club Fair Budget: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#amount` | `HTMLSelectElement` | change: selects step 10/20/30 for future clicks |
| `#clubs` | `HTMLDivElement` | generated named allocation buttons |
| `#undo` | `HTMLButtonElement` | click: restore previous successful allocation |
| `#reset` | `HTMLButtonElement` | click: clear all local state |

| Selector | Derived output |
|---|---|
| `#clubs` | four project cards and progress |
| `#receipts` | append-only successful-change history until undo/reset |
| `#summary` | allocated and left |
| `#status` | success/rejection/undo |

Four fixed project allocations start at zero, with individual caps 40/50/40/50 and shared cap 120 fictional points. A successful adjustment snapshots allocations and appends a receipt; rejected changes leave history intact. Undo pops both snapshot and receipt. Reset empties all state.

### Boundary conditions

Removing below zero, exceeding a project cap or shared total is rejected. Reset redraws but does not clear prior status text. This is invented project arithmetic, not student scores, money, payments or endorsements.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](club-fair-budget.js)
