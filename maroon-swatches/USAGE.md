# Use Maroon Swatches

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. fill `#split` with `65` → `#ratio` text = `65% / 35%`
2. fill `#left` with `#123456` → `#summary` text = `#123456 · #F6EDDA`
3. fill `#split` with `0` → `#ratio` text = `0% / 100%`
4. fill `#split` with `100` → `#ratio` text = `100% / 0%`

### What to observe

Two native color values and one 0–100 split drive a hard-stop linear-gradient with left share from zero to split and right from split to 100. Ratio reports complementary percentages; summary uppercases both hex strings.

At either endpoint one color occupies the whole sample. Equal colors make the division invisible though ratio remains exact. Not a blending, contrast certification or physical ink system.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
