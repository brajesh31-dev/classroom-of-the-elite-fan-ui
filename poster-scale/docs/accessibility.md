# Poster Scale: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled select and range support keyboard adjustments. Read the textual dimensions as independent feedback; poster geometry is not interactive. Range may move in discrete default steps, and native select UI differs across browsers. The script leaves #summary and #status unchanged.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: CSS min-height:65px and content/padding may override visually ideal aspect ratio for narrow host widths; numeric model uses ratio only. Do not compare pixel height as actual measurement. Script listens native input on both controls; programmatic value assignment must dispatch it. No print or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
