# Use Expense Slips

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. click `#add` → `#summary` text = `12 POINTS TOTAL`
2. fill `#item` with `Labels` → `#summary` text = `12 POINTS TOTAL`
3. fill `#points` with `5` → `#summary` text = `12 POINTS TOTAL`
4. click `#add` → `#summary` text = `17 POINTS TOTAL`
5. named `Remove Paper` → `#summary` text = `5 POINTS TOTAL`
6. fill `#points` with `0` → `#summary` text = `5 POINTS TOTAL`
7. click `#add` → `#summary` text = `5 POINTS TOTAL`

### What to observe

Add reads trimmed item and numeric value; only nonempty item and integer points 1–200 append a record. Redraw totals all records, and Remove splices selected index.

Blank, fractional, negative or above-200 points silently append nothing; duplicates allowed, inputs retained. Fictional points only, not money, receipts or budget authorization.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
