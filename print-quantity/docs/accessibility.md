# Print Quantity: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Labelled native numbers and double-sided checkbox support typing, stepping and Space. Read both textual sheet count and per-copy explanation. #summary and status are not updated; invalid message is on #sheets. Do not rely on the stale #stack after an invalid edit.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Empty numeric input becomes zero and is invalid here. Invalid branch changes #sheets only and leaves previous #stack alive, so interpret its details only after valid result. The calculation is per-copy count only, not actual printer configuration or paper handling advice.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
