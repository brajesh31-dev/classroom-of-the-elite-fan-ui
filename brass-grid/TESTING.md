# Testing Brass Grid

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check brass-grid/brass-grid.js
TEST_ONLY=brass-grid node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. fill `#cols` with `6` → `#summary` text = `18 CELLS`; `#grid line` count = `11`
2. fill `#rows` with `5` → `#summary` text = `30 CELLS`; `#grid line` count = `13`
3. fill `#rows` with `2` → `#summary` text = `12 CELLS`; `#grid line` count = `10`

Review these failure boundaries: Both endpoints are inclusive. The native range prevents zero; injected unmatched values are outside the contract. No export or stored design.

### Manual acceptance

Use arrow keys on either range; visual lines are decorative, while the numeric cell count is independently readable.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
