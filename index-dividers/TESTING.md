# Testing Index Dividers

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check index-dividers/index-dividers.js
TEST_ONLY=index-dividers node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. named `Up Books` → `#summary` text = `Books / Art / Music / Language`
2. named `Down Books` → `#summary` text = `Art / Books / Music / Language`
3. named `Down Music` → `#summary` text = `Art / Books / Language / Music`
4. click `#reset` → `#summary` text = `Art / Books / Music / Language`

Review these failure boundaries: Moving to an edge disables the corresponding direction; focus restoration attempts that same button, which may be disabled. No drag, new entries, undo history or export.

### Manual acceptance

Named native movement buttons and disabled boundaries support keyboard reordering. Read updated summary and check focus when a moved item reaches an edge.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
