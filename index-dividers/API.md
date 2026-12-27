# Index Dividers: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#dividers` | `HTMLDivElement` | generated Up/Down buttons |
| `#reset` | `HTMLButtonElement` | click: restore initial order |

| Selector | Derived output |
|---|---|
| `#dividers` | ordered rows and disabled boundary controls |
| `#summary` | slash-separated order |

Initial names Art, Books, Music, Language. Up/Down swaps neighboring items, boundary buttons disabled. Reset restores initial order; summary joins with slash.

### Boundary conditions

Moving to an edge disables the corresponding direction; focus restoration attempts that same button, which may be disabled. No drag, new entries, undo history or export.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](index-dividers.js)
