# Testing Club Emblem

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check club-emblem/club-emblem.js
TEST_ONLY=club-emblem node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. select `#shape` with `Diamond` → `#summary` text = `DIAMOND · LC`; `#badge polygon` count = `1`
2. fill `#initials` with `art` → `#summary` text = `DIAMOND · ART`; `#badge text` text = `ART`
3. select `#shape` with `Square` → `#badge rect` count = `1`

Review these failure boundaries: Blank initials are permitted; Unicode uppercase may grow beyond three code units, so maxlength is not a rendered-width guarantee. No official emblem validation or export.

### Manual acceptance

Shape and color have visible native labels. Uppercase text and chosen shape are reflected in summary; color is not repeated there, so read the color control.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
