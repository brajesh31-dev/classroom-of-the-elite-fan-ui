# Troubleshooting Index Dividers

| Symptom | Evidence to check |
|---|---|
| Initial display absent | Confirm [source script](index-dividers.js) is loaded after [exact markup](index.html), and required IDs exist. |
| Values change without an update | Use the actual native event described in [API](API.md); a script assigning value alone may not trigger the handler. |
| State not retained after reload | Expected: local ephemeral demonstration, not persistent application storage. |
| Unexpected results | Moving to an edge disables the corresponding direction; focus restoration attempts that same button, which may be disabled. No drag, new entries, undo history or export. |
| Component appears cramped | Keep responsive grid styles, native labels and readable output; inspect 320px with browser zoom and keyboard. |

Initial names Art, Books, Music, Language. Up/Down swaps neighboring items, boundary buttons disabled. Reset restores initial order; summary joins with slash.

Verified GitHub v0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. GitHub Packages v0.1.0 and the named release are verified; public npm submission deferred. Compatible authorized markup is required.

If reporting a fault, provide the source revision, browser/version, viewport and reduced-motion preference, exact native steps, expected result and observed text. Use only invented sample inputs, no student records or private data. [Reproduction checklist](TESTING.md) and [fixture](tests/fixtures/scenario.json).
