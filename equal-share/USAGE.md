# Use Equal Share

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. fill `#points` with `53` → `#summary` text = `13 EACH`
2. fill `#groups` with `5` → `#summary` text = `10 EACH`; `#remain` text = `3 points unallocated`; `#shares .card` count = `5`
3. fill `#points` with `0` → `#summary` text = `0 EACH`; `#remain` text = `0 points unallocated`

### What to observe

Whole fictional points are distributed as floor(points/groups) for each project and remainder points%groups. The card list has one entry per group.

Zero points is valid, and 2–8 groups avoid division by zero within native range. No group assignment or real allocation is made.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
