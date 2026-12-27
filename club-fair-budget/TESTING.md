# Testing Club Fair Budget

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check club-fair-budget/club-fair-budget.js
TEST_ONLY=club-fair-budget node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. named `Add points to Library` → `#summary` text = `10 / 120 ALLOCATED · 110 LEFT`
2. select `#amount` with `30` → `#summary` text = `10 / 120 ALLOCATED · 110 LEFT`
3. named `Add points to Library` → `#summary` text = `40 / 120 ALLOCATED · 80 LEFT`; `#receipts .card` count = `2`
4. named `Add points to Library` → `#status` text = `Cannot allocate above project cap or shared budget`; `#receipts .card` count = `2`
5. click `#undo` → `#summary` text = `10 / 120 ALLOCATED · 110 LEFT`
6. click `#reset` → `#summary` text = `0 / 120 ALLOCATED · 120 LEFT`; `#undo` disabled = `True`

Review these failure boundaries: Removing below zero, exceeding a project cap or shared total is rejected. Reset redraws but does not clear prior status text. This is invented project arithmetic, not student scores, money, payments or endorsements.

### Manual acceptance

Every generated +/- button has a project-specific accessible name; successful redraw restores focus to the corresponding direction. Undo is disabled when history empty, and progress has a labelled project allocation.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
