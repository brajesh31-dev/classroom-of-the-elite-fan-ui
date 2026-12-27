# Paper Pairs: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

The generated button has accessible name Pattern N, expanded with its visible motif when revealed. Both open and matched buttons are native disabled; mismatch disables all choices, but Hide and Reset remain separate. Every draw replaces cards and no explicit focus restoration exists; use Tab to reach Hide or Reset after a reveal.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: The first reveal also enables Hide, allowing a single unmatched pick to be concealed. A mismatch does not clear automatically and cannot be resolved by starting another card; use Hide. Do not programmatically re-enable disabled buttons because the private handler assumes a valid pick. Reset is fixed, not shuffle.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
