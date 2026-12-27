# Troubleshooting Event Reminder Notes

| Symptom | Evidence to check |
|---|---|
| Initial display absent | Confirm [source script](event-reminder-notes.js) is loaded after [exact markup](index.html), and required IDs exist. |
| Values change without an update | Use the actual native event described in [API](API.md); a script assigning value alone may not trigger the handler. |
| State not retained after reload | Expected: local ephemeral demonstration, not persistent application storage. |
| Unexpected results | Same date and duplicate text are allowed; inputs remain populated after add. Blank values silently add nothing. No reminder scheduling, notifications, calendar, external alerts or persistence. |
| Component appears cramped | Keep responsive grid styles, native labels and readable output; inspect 320px with browser zoom and keyboard. |

Add trims note and requires nonempty native date. Stored {n,d} records are sorted by date string on every redraw; remove deletes the selected object, including among duplicate records.

Verified GitHub v0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. GitHub Packages v0.1.0 and the named release are verified; public npm submission deferred. Compatible authorized markup is required.

If reporting a fault, provide the source revision, browser/version, viewport and reduced-motion preference, exact native steps, expected result and observed text. Use only invented sample inputs, no student records or private data. [Reproduction checklist](TESTING.md) and [fixture](tests/fixtures/scenario.json).
