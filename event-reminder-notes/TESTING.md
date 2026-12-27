# Testing Event Reminder Notes

The repository [component browser suite](../tools/test-components.cjs) includes this chapter at 930, 390 and 320 pixels with reduced motion at 320; it verifies image decode, viewport overflow and page errors as well as chapter-specific assertions. Run from repository root with the project's existing Playwright setup:

```sh
node --check event-reminder-notes/event-reminder-notes.js
TEST_ONLY=event-reminder-notes node tools/test-components.cjs
```

### Additional deterministic fixture

[Source-derived scenario](tests/fixtures/scenario.json) describes initial state and native event actions, not a browser test result.

1. click `#add` → `#summary` text = `1 NOTES`
2. fill `#note` with `Prepare labels` → `#summary` text = `1 NOTES`
3. fill `#date` with `2026-06-01` → `#summary` text = `1 NOTES`
4. click `#add` → `#summary` text = `2 NOTES`; `#notes .card:first-child strong` text = `2026-06-01 · Prepare labels`
5. named `Remove Prepare labels` → `#summary` text = `1 NOTES`

Review these failure boundaries: Same date and duplicate text are allowed; inputs remain populated after add. Blank values silently add nothing. No reminder scheduling, notifications, calendar, external alerts or persistence.

### Manual acceptance

Date input uses browser native date semantics; Remove name includes note text. Duplicate names can require card context. Rebuilt list does not explicitly restore focus after removal.

Check source art loads only in the illustrated demo; do not treat preview artwork as distributable code. Verify the literal summary and output after each action, no uncaught errors, no horizontal overflow, and state reset after full reload. Existing browser coverage is not automatically evidence for newly added scenarios. Hosted/browser verification remains pending for these documentation additions.
