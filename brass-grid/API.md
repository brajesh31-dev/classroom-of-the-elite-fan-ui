# Brass Grid: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#cols` | `HTMLInputElement` | input: columns 2–8, default 4 |
| `#rows` | `HTMLInputElement` | input: rows 2–8, default 3 |

| Selector | Derived output |
|---|---|
| `#grid` | SVG rectangle and grid lines |
| `#summary` | product in CELLS |

Each range provides an integer grid density; draw replaces the SVG with a 240 × 180 backing rectangle plus columns+1 vertical and rows+1 horizontal lines. The summary is the product, not the number of SVG lines.

### Boundary conditions

Both endpoints are inclusive. The native range prevents zero; injected unmatched values are outside the contract. No export or stored design.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](brass-grid.js)
