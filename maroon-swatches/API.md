# Maroon Swatches: native DOM API

The supported source contract is the existing HTML IDs, native input/change/click events, and observed DOM after each handler. It is not a module export, constructor, custom event, public mutable state, or standalone custom element.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#left` | `HTMLInputElement` | input: native color #812d48 |
| `#right` | `HTMLInputElement` | input: native color #f6edda |
| `#split` | `HTMLInputElement` | input: 0–100 default 50 |

| Selector | Derived output |
|---|---|
| `#swatch` | inline CSS hard-stop gradient |
| `#ratio` | complementary shares |
| `#summary` | uppercase color hex values |

Two native color values and one 0–100 split drive a hard-stop linear-gradient with left share from zero to split and right from split to 100. Ratio reports complementary percentages; summary uppercases both hex strings.

### Boundary conditions

At either endpoint one color occupies the whole sample. Equal colors make the division invisible though ratio remains exact. Not a blending, contrast certification or physical ink system.

Read the visible outputs after the native event. Setting an element value programmatically without dispatching its actual wired event does not redraw. Keep the exact source document structure; generated children are recreated rather than guaranteed stable references.

[Machine-readable contract](contracts/component.json) · [Type-only selector map](types/component.d.ts) · [Data contract](DATA-CONTRACT.md) · [Source](maroon-swatches.js)
