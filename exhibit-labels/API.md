# Exhibit Labels: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#title` | `HTMLInputElement` | click Add reads trimmed text, maxlength 40 |
| `#category` | `HTMLSelectElement` | click Add reads Art/Books/Music |
| `#add` | `HTMLButtonElement` | click: create label |
| `#export` | `HTMLButtonElement` | click: download current local JSON |
| `#labels` | `HTMLDivElement` | generated Remove buttons |

| Selector | Derived output |
|---|---|
| `#labels` | cards in insertion order |
| `#summary` | LABELS count |

Add trims title and stores {n,c} from title and category in insertion order. Remove splices the selected index. Download serializes entire current array as exhibit-labels.json via local Blob and temporary object URL.

### Boundary conditions

Duplicates allowed; blank title adds nothing. Export is a readable JSON array, including [] when empty, not artwork or a remote upload. Input remains as entered.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](exhibit-labels.js)
