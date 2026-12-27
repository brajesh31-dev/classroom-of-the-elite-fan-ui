# Use Club Emblem

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. select `#shape` with `Diamond` → `#summary` text = `DIAMOND · LC`; `#badge polygon` count = `1`
2. fill `#initials` with `art` → `#summary` text = `DIAMOND · ART`; `#badge text` text = `ART`
3. select `#shape` with `Square` → `#badge rect` count = `1`

### What to observe

Select Circle, Diamond or Square, a native color and up to three initial characters. Redraw replaces the SVG shape and a centered text node; text is uppercased and inserted through textContent.

Blank initials are permitted; Unicode uppercase may grow beyond three code units, so maxlength is not a rendered-width guarantee. No official emblem validation or export.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
