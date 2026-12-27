# Use Event Reminder Notes

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. click `#add` → `#summary` text = `1 NOTES`
2. fill `#note` with `Prepare labels` → `#summary` text = `1 NOTES`
3. fill `#date` with `2026-06-01` → `#summary` text = `1 NOTES`
4. click `#add` → `#summary` text = `2 NOTES`; `#notes .card:first-child strong` text = `2026-06-01 · Prepare labels`
5. named `Remove Prepare labels` → `#summary` text = `1 NOTES`

### What to observe

Add trims note and requires nonempty native date. Stored {n,d} records are sorted by date string on every redraw; remove deletes the selected object, including among duplicate records.

Same date and duplicate text are allowed; inputs remain populated after add. Blank values silently add nothing. No reminder scheduling, notifications, calendar, external alerts or persistence.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
