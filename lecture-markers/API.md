# Lecture Markers: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#note` | `HTMLInputElement` | click Add reads trimmed text maxlength 60 |
| `#topic` | `HTMLSelectElement` | click Add reads Art/Literature/Math |
| `#add` | `HTMLButtonElement` | click: append incomplete note |
| `#view` | `HTMLSelectElement` | change: All or selected topic |
| `#notes` | `HTMLDivElement` | generated Complete/Reopen buttons |

| Selector | Derived output |
|---|---|
| `#notes` | filtered cards |
| `#summary` | done/visible COMPLETE |

Add trims note, stores topic and done=false. View filters All or topic; generated Complete/Reopen buttons toggle that record. Summary completed/visible counts is relative to current filter.

### Boundary conditions

Duplicate titles allowed, blank text silently ignored. No delete, calendar, assessment or storage. Adding while another topic is filtered may yield no visible row.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](lecture-markers.js)
