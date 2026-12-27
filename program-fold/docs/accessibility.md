# Program Fold: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Two labelled native selects expose keyboard options. SVG accessible name describes decorative program folding guides. Summary conveys count independent of visual dashes. No individual SVG path interaction, export or speech. Native change is used, not a custom event.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Lines show divisions, not mountain/valley direction, physical crease allowance, or dimensions. The division count is rect intervals rather than number of SVG nodes. Selected color changes only rectangle; geometry unchanged. Keep viewBox and text beside graphic.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
