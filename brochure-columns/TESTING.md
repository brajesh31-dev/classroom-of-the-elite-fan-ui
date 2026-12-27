# Testing Brochure Columns

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check brochure-columns/brochure-columns.js
TEST_ONLY=brochure-columns node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. select `#cols` with `3` → `#summary` text = `3 COLUMNS · 12 PX`
2. fill `#gap` with `20` → `#summary` text = `3 COLUMNS · 20 PX`
3. select `#cols` with `1` → `#summary` text = `1 COLUMNS · 20 PX`

Review these failure boundaries: One column still stores a gutter value even when no inter-column gap is visible. Actual CSS reflow is width-dependent; not a print pagination engine.

### Manual acceptance

Native select and range support keyboard navigation; text remains in source DOM order. Avoid interpreting visual column position as tab order.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
