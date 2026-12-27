# Timetable Overlap: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Four native labelled time fields; browser-specific controls. Text result is separate from two decorative day bars. #summary and status are unchanged. Invalid result explicitly warns but old bars may remain; read valid textual result before interpreting the diagram.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank time yields nonfinite minute because missing minute portion. Reversed intervals invalid; equal endpoints allowed and zero overlap. No dates, DST, timezone, buffering, appointment or safety planning. Invalid path leaves previous timeline nodes unchanged. Test valid restoration.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
