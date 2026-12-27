# Study Slot Picker: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native dynamically generated buttons provide slot name plus formatted time and aria-pressed. Conflict is native disabled; no separate label clarifies why in accessible name. Rebuild replaces buttons without explicit focus restoration; inspect keyboard focus after a choice. Clear remains outside generated list.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Candidate selection uses disabled guard at DOM layer; callback itself toggles without a second overlap check. Do not invoke disabled callbacks. Model has no timezone/date, location, room or personal data; no notifications. Fixed categories are decorative study names; nothing plays audio.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
