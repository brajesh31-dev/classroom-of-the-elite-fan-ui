# Testing Maroon Swatches

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check maroon-swatches/maroon-swatches.js
TEST_ONLY=maroon-swatches node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. fill `#split` with `65` → `#ratio` text = `65% / 35%`
2. fill `#left` with `#123456` → `#summary` text = `#123456 · #F6EDDA`
3. fill `#split` with `0` → `#ratio` text = `0% / 100%`
4. fill `#split` with `100` → `#ratio` text = `100% / 0%`

Review these failure boundaries: At either endpoint one color occupies the whole sample. Equal colors make the division invisible though ratio remains exact. Not a blending, contrast certification or physical ink system.

### Manual acceptance

Labelled native color wells and range; ratio and hex text describe the state independently of color perception.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
