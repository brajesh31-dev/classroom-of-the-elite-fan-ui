# Testing Exhibit Labels

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check exhibit-labels/exhibit-labels.js
TEST_ONLY=exhibit-labels node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. click `#add` → `#summary` text = `1 LABELS`; `#labels h3` text = `Paper designs`
2. fill `#title` with `   ` → `#summary` text = `1 LABELS`
3. click `#add` → `#summary` text = `1 LABELS`
4. named `Remove Paper designs` → `#summary` text = `0 LABELS`

Review these failure boundaries: Duplicates allowed; blank title adds nothing. Export is a readable JSON array, including [] when empty, not artwork or a remote upload. Input remains as entered.

### Manual acceptance

Native title and category labels; remove buttons include title. Duplicate title buttons need card context. Focus can be lost when cards are rebuilt. Download uses explicit button; no automatic transfer.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
