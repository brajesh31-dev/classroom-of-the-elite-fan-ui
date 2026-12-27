# Club Emblem: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#shape` | `HTMLSelectElement` | input: Circle/Diamond/Square |
| `#color` | `HTMLInputElement` | input: native RGB color |
| `#initials` | `HTMLInputElement` | input: maxlength 3, LC |

| Selector | Derived output |
|---|---|
| `#badge` | shape element + SVG text |
| `#summary` | uppercase shape and initials |

Select Circle, Diamond or Square, a native color and up to three initial characters. Redraw replaces the SVG shape and a centered text node; text is uppercased and inserted through textContent.

### Boundary conditions

Blank initials are permitted; Unicode uppercase may grow beyond three code units, so maxlength is not a rendered-width guarantee. No official emblem validation or export.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](club-emblem.js)
