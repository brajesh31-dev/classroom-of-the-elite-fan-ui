# Use Lecture Markers

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. click `#add` → `#summary` text = `0/1 COMPLETE`
2. named `Complete Paper composition` → `#summary` text = `1/1 COMPLETE`
3. select `#view` with `Math` → `#summary` text = `0/0 COMPLETE`
4. select `#view` with `All` → `#summary` text = `1/1 COMPLETE`
5. named `Reopen Paper composition` → `#summary` text = `0/1 COMPLETE`

### What to observe

Add trims note, stores topic and done=false. View filters All or topic; generated Complete/Reopen buttons toggle that record. Summary completed/visible counts is relative to current filter.

Duplicate titles allowed, blank text silently ignored. No delete, calendar, assessment or storage. Adding while another topic is filtered may yield no visible row.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
