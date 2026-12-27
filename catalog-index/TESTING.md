# Testing Catalog Index

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check catalog-index/catalog-index.js
TEST_ONLY=catalog-index node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. fill `#query` with `Mori` → `#summary` text = `2 BOOKS`; `#catalog .card` count = `2`
2. select `#sort` with `Code` → `#catalog .card:first-child` text = `Campus Poetry · Mori · A09`
3. fill `#query` with `B03` → `#summary` text = `1 BOOKS`
4. fill `#query` with `zzzz` → `#summary` text = `0 BOOKS`; `#catalog .card` count = `0`

Review these failure boundaries: Search is not trimmed; whitespace can match literal spaces or yield zero. Code search works even though introductory text mentions title/author. No records can be created or edited.

### Manual acceptance

Use native search and sort controls; summary gives match count; cards contain text only and are not clickable. Empty results have count zero.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
