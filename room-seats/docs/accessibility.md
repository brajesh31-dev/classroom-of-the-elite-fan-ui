# Room Seats: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Each numbered button has aria-pressed plus accessible name Seat N open/occupied. The runtime explicitly focuses the replacement clicked seat after toggle. Resize and Reset redraw without focus target, leaving persistent select/reset; test keyboard position. Counts give textual state independent of maroon fill.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: The rows select listens change. Shrinking discards tail occupancy by setting array.length; growing cannot restore. No reserved state or capacity validation external to native select. Occupied choices remain enabled to toggle open. No personal records.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
