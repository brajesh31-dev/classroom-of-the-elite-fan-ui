# Testing Estimate Compare

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check estimate-compare/estimate-compare.js
TEST_ONLY=estimate-compare node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. fill `#a` with `90` → `#summary` text = `B LOWER`; `#difference` text = `5 point difference`
2. fill `#b` with `90` → `#summary` text = `EQUAL`; `#difference` text = `0 point difference`
3. fill `#a` with `0` → `#summary` text = `A LOWER`

Review these failure boundaries: No real price estimate, procurement, currency or recommendation. Equal values are explicitly handled; not a comparison across multiple hidden categories.

### Manual acceptance

Both sliders labelled and each card visibly identifies estimate and value. Progress elements lack an explicit accessible name in baseline; add names in a downstream accessible adapter if reusing markup.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
