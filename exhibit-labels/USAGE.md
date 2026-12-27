# Use Exhibit Labels

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. click `#add` → `#summary` text = `1 LABELS`; `#labels h3` text = `Paper designs`
2. fill `#title` with `   ` → `#summary` text = `1 LABELS`
3. click `#add` → `#summary` text = `1 LABELS`
4. named `Remove Paper designs` → `#summary` text = `0 LABELS`

### What to observe

Add trims title and stores {n,c} from title and category in insertion order. Remove splices the selected index. Download serializes entire current array as exhibit-labels.json via local Blob and temporary object URL.

Duplicates allowed; blank title adds nothing. Export is a readable JSON array, including [] when empty, not artwork or a remote upload. Input remains as entered.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
