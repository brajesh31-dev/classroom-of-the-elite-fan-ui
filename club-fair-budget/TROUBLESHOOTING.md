# Troubleshooting Club Fair Budget

| Symptom | Evidence to check |
|---|---|
| Initial display absent | Confirm [source script](club-fair-budget.js) is loaded after [exact markup](index.html), and required IDs exist. |
| Values change without an update | Use the actual native event described in [API](API.md); a script assigning value alone may not trigger the handler. |
| State not retained after reload | Expected: local ephemeral demonstration, not persistent application storage. |
| Unexpected results | Removing below zero, exceeding a project cap or shared total is rejected. Reset redraws but does not clear prior status text. This is invented project arithmetic, not student scores, money, payments or endorsements. |
| Component appears cramped | Keep responsive grid styles, native labels and readable output; inspect 320px with browser zoom and keyboard. |

Four fixed project allocations start at zero, with individual caps 40/50/40/50 and shared cap 120 fictional points. A successful adjustment snapshots allocations and appends a receipt; rejected changes leave history intact. Undo pops both snapshot and receipt. Reset empties all state.

Held source-only: named franchise records and fixed CSS portrait WebP coupling. No new registry package or npm submission claimed.

If reporting a fault, provide the source revision, browser/version, viewport and reduced-motion preference, exact native steps, expected result and observed text. Use only invented sample inputs, no student records or private data. [Reproduction checklist](TESTING.md) and [fixture](tests/fixtures/scenario.json).
