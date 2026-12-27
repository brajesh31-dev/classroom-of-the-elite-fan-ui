# Troubleshooting Maroon Swatches

| Symptom | Evidence to check |
|---|---|
| Initial display absent | Confirm [source script](maroon-swatches.js) is loaded after [exact markup](index.html), and required IDs exist. |
| Values change without an update | Use the actual native event described in [API](API.md); a script assigning value alone may not trigger the handler. |
| State not retained after reload | Expected: local ephemeral demonstration, not persistent application storage. |
| Unexpected results | At either endpoint one color occupies the whole sample. Equal colors make the division invisible though ratio remains exact. Not a blending, contrast certification or physical ink system. |
| Component appears cramped | Keep responsive grid styles, native labels and readable output; inspect 320px with browser zoom and keyboard. |

Two native color values and one 0–100 split drive a hard-stop linear-gradient with left share from zero to split and right from split to 100. Ratio reports complementary percentages; summary uppercases both hex strings.

Verified GitHub v0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. GitHub Packages v0.1.0 and the named release are verified; public npm submission deferred. Compatible authorized markup is required.

If reporting a fault, provide the source revision, browser/version, viewport and reduced-motion preference, exact native steps, expected result and observed text. Use only invented sample inputs, no student records or private data. [Reproduction checklist](TESTING.md) and [fixture](tests/fixtures/scenario.json).
