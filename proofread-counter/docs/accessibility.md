# Proofread Counter: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Text area is labelled and supports standard editing and newline entry; metric cards are static text and preview preserves line breaks. Focus remains in the persistent textarea while metrics rebuild. The summary/status fields are not updated; use the named metric card rather than expecting a live announcement.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Whitespace-only nonempty text has zero words but nonzero characters and at least one line. Trailing newline counts an additional line. Native maxlength500 concerns UTF-16 editing units, while model counts code points. Do not claim Unicode grapheme segmentation or linguistic word detection.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
