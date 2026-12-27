# Use Index Dividers

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. named `Up Books` → `#summary` text = `Books / Art / Music / Language`
2. named `Down Books` → `#summary` text = `Art / Books / Music / Language`
3. named `Down Music` → `#summary` text = `Art / Books / Language / Music`
4. click `#reset` → `#summary` text = `Art / Books / Music / Language`

### What to observe

Initial names Art, Books, Music, Language. Up/Down swaps neighboring items, boundary buttons disabled. Reset restores initial order; summary joins with slash.

Moving to an edge disables the corresponding direction; focus restoration attempts that same button, which may be disabled. No drag, new entries, undo history or export.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
