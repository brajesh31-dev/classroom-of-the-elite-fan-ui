# Use Brass Grid

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. fill `#cols` with `6` → `#summary` text = `18 CELLS`; `#grid line` count = `11`
2. fill `#rows` with `5` → `#summary` text = `30 CELLS`; `#grid line` count = `13`
3. fill `#rows` with `2` → `#summary` text = `12 CELLS`; `#grid line` count = `10`

### What to observe

Each range provides an integer grid density; draw replaces the SVG with a 240 × 180 backing rectangle plus columns+1 vertical and rows+1 horizontal lines. The summary is the product, not the number of SVG lines.

Both endpoints are inclusive. The native range prevents zero; injected unmatched values are outside the contract. No export or stored design.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
