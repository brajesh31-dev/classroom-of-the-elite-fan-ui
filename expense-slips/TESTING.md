# Testing Expense Slips

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check expense-slips/expense-slips.js
TEST_ONLY=expense-slips node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. click `#add` → `#summary` text = `12 POINTS TOTAL`
2. fill `#item` with `Labels` → `#summary` text = `12 POINTS TOTAL`
3. fill `#points` with `5` → `#summary` text = `12 POINTS TOTAL`
4. click `#add` → `#summary` text = `17 POINTS TOTAL`
5. named `Remove Paper` → `#summary` text = `5 POINTS TOTAL`
6. fill `#points` with `0` → `#summary` text = `5 POINTS TOTAL`
7. click `#add` → `#summary` text = `5 POINTS TOTAL`

Review these failure boundaries: Blank, fractional, negative or above-200 points silently append nothing; duplicates allowed, inputs retained. Fictional points only, not money, receipts or budget authorization.

### Manual acceptance

Number input supports keyboard edits, remove labels include item name, total is always text. Duplicate names require row context and redraw may lose focus.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
