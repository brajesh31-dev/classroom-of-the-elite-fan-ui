# Testing Lecture Markers

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check lecture-markers/lecture-markers.js
TEST_ONLY=lecture-markers node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. click `#add` → `#summary` text = `0/1 COMPLETE`
2. named `Complete Paper composition` → `#summary` text = `1/1 COMPLETE`
3. select `#view` with `Math` → `#summary` text = `0/0 COMPLETE`
4. select `#view` with `All` → `#summary` text = `1/1 COMPLETE`
5. named `Reopen Paper composition` → `#summary` text = `0/1 COMPLETE`

Review these failure boundaries: Duplicate titles allowed, blank text silently ignored. No delete, calendar, assessment or storage. Adding while another topic is filtered may yield no visible row.

### Manual acceptance

Native selects and labels, explicit Complete/Reopen names; duplicate text needs context. Toggle redraw does not restore focus, and summary is not inherently live.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
