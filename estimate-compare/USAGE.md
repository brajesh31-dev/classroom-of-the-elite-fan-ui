# Use Estimate Compare

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. fill `#a` with `90` → `#summary` text = `B LOWER`; `#difference` text = `5 point difference`
2. fill `#b` with `90` → `#summary` text = `EQUAL`; `#difference` text = `0 point difference`
3. fill `#a` with `0` → `#summary` text = `A LOWER`

### What to observe

Two independent ranges update two native progress indicators capped at 150 and calculate absolute difference. Summary is EQUAL, A LOWER or B LOWER.

No real price estimate, procurement, currency or recommendation. Equal values are explicitly handled; not a comparison across multiple hidden categories.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
