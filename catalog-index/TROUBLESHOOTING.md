# Troubleshooting Catalog Index

| Symptom | Evidence to check |
|---|---|
| Initial display absent | Confirm [source script](catalog-index.js) is loaded after [exact markup](index.html), and required IDs exist. |
| Values change without an update | Use the actual native event described in [API](API.md); a script assigning value alone may not trigger the handler. |
| State not retained after reload | Expected: local ephemeral demonstration, not persistent application storage. |
| Unexpected results | Search is not trimmed; whitespace can match literal spaces or yield zero. Code search works even though introductory text mentions title/author. No records can be created or edited. |
| Component appears cramped | Keep responsive grid styles, native labels and readable output; inspect 320px with browser zoom and keyboard. |

Filters four fixed title/author/code tuples by case-insensitive substring of their joined fields, then sorts by title or code using localeCompare. Each match becomes one card.

Verified GitHub v0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. GitHub Packages v0.1.0 and the named release are verified; public npm submission deferred. Compatible authorized markup is required.

If reporting a fault, provide the source revision, browser/version, viewport and reduced-motion preference, exact native steps, expected result and observed text. Use only invented sample inputs, no student records or private data. [Reproduction checklist](TESTING.md) and [fixture](tests/fixtures/scenario.json).
