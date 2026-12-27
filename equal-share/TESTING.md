# Testing Equal Share

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check equal-share/equal-share.js
TEST_ONLY=equal-share node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. fill `#points` with `53` → `#summary` text = `13 EACH`
2. fill `#groups` with `5` → `#summary` text = `10 EACH`; `#remain` text = `3 points unallocated`; `#shares .card` count = `5`
3. fill `#points` with `0` → `#summary` text = `0 EACH`; `#remain` text = `0 points unallocated`

Review these failure boundaries: Zero points is valid, and 2–8 groups avoid division by zero within native range. No group assignment or real allocation is made.

### Manual acceptance

Native labelled sliders; each card explicitly states project ordinal and share, remainder is textual.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
