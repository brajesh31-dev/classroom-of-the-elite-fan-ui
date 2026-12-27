# Stationery Order: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Labelled numeric fields allow standard typing and stepping; individual cards explicitly identify item, quantity and points. Total is textual and validation also appears there, not #summary. Existing rows may be stale after invalid input; use total validity first.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank field coerces to zero and is valid. Invalid number sets total prompt and returns before rerendering #order; prior item cards remain visible. These are model points not prices. Native field values are not normalized by script.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
