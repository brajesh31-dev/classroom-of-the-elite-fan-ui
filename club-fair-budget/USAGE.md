# Use Club Fair Budget

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. named `Add points to Library` → `#summary` text = `10 / 120 ALLOCATED · 110 LEFT`
2. select `#amount` with `30` → `#summary` text = `10 / 120 ALLOCATED · 110 LEFT`
3. named `Add points to Library` → `#summary` text = `40 / 120 ALLOCATED · 80 LEFT`; `#receipts .card` count = `2`
4. named `Add points to Library` → `#status` text = `Cannot allocate above project cap or shared budget`; `#receipts .card` count = `2`
5. click `#undo` → `#summary` text = `10 / 120 ALLOCATED · 110 LEFT`
6. click `#reset` → `#summary` text = `0 / 120 ALLOCATED · 120 LEFT`; `#undo` disabled = `True`

### What to observe

Four fixed project allocations start at zero, with individual caps 40/50/40/50 and shared cap 120 fictional points. A successful adjustment snapshots allocations and appends a receipt; rejected changes leave history intact. Undo pops both snapshot and receipt. Reset empties all state.

Removing below zero, exceeding a project cap or shared total is rejected. Reset redraws but does not clear prior status text. This is invented project arithmetic, not student scores, money, payments or endorsements.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
