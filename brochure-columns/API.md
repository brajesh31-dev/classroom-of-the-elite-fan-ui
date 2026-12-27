# Brochure Columns: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#cols` | `HTMLSelectElement` | input: 1/2/3 columns |
| `#gap` | `HTMLInputElement` | input: 4–30 px gutter, default 12 |

| Selector | Derived output |
|---|---|
| `#brochure` | inline columnCount and columnGap |
| `#summary` | column/gutter text |

Native select and range input update the mock brochure inline CSS columnCount and columnGap on every input, including initialization. Existing paragraph text is not changed.

### Boundary conditions

One column still stores a gutter value even when no inter-column gap is visible. Actual CSS reflow is width-dependent; not a print pagination engine.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](brochure-columns.js)
