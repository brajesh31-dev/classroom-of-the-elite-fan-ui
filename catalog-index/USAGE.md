# Use Catalog Index

Open [the source demo](index.html). Follow the labelled controls rather than editing the internal array or generated markup. The following source-derived exercise starts after a fresh reload.

1. fill `#query` with `Mori` → `#summary` text = `2 BOOKS`; `#catalog .card` count = `2`
2. select `#sort` with `Code` → `#catalog .card:first-child` text = `Campus Poetry · Mori · A09`
3. fill `#query` with `B03` → `#summary` text = `1 BOOKS`
4. fill `#query` with `zzzz` → `#summary` text = `0 BOOKS`; `#catalog .card` count = `0`

### What to observe

Filters four fixed title/author/code tuples by case-insensitive substring of their joined fields, then sorts by title or code using localeCompare. Each match becomes one card.

Search is not trimmed; whitespace can match literal spaces or yield zero. Code search works even though introductory text mentions title/author. No records can be created or edited.

The page is fictional and local. Reload to return to its defined initial state; there is no application persistence. Use [testing guidance](TESTING.md) to reproduce edge cases and [accessibility notes](ACCESSIBILITY.md) for keyboard interaction.
