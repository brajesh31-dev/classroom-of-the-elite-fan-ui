# Event Reminder Notes: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#note` | `HTMLInputElement` | click Add reads trimmed text, maxlength 60 |
| `#date` | `HTMLInputElement` | click Add reads native ISO date |
| `#add` | `HTMLButtonElement` | click: append valid note |
| `#notes` | `HTMLDivElement` | generated Remove buttons |

| Selector | Derived output |
|---|---|
| `#notes` | sorted cards |
| `#summary` | NOTES count |

Add trims note and requires nonempty native date. Stored {n,d} records are sorted by date string on every redraw; remove deletes the selected object, including among duplicate records.

### Boundary conditions

Same date and duplicate text are allowed; inputs remain populated after add. Blank values silently add nothing. No reminder scheduling, notifications, calendar, external alerts or persistence.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](event-reminder-notes.js)
