# Use Brochure Columns

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. select `#cols` with `3` → `#summary` text = `3 COLUMNS · 12 PX`
2. fill `#gap` with `20` → `#summary` text = `3 COLUMNS · 20 PX`
3. select `#cols` with `1` → `#summary` text = `1 COLUMNS · 20 PX`

### What to observe

Native select and range input update the mock brochure inline CSS columnCount and columnGap on every input, including initialization. Existing paragraph text is not changed.

One column still stores a gutter value even when no inter-column gap is visible. Actual CSS reflow is width-dependent; not a print pagination engine.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
