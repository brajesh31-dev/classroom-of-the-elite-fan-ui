# Vocabulary Flips: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Four persistent native buttons and textual flashcard. Flip is a toggle with aria-pressed, summary counts learned independent of card side. Mark learned remains enabled for repeats, with no separate learned indicator for current term. Keyboard focus stays on the persistent button. No automatic speech or audio.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Mark learned can be activated without flipping, so count is user designation not a comprehension assessment. Next wraps all four not only unlearned. Reset fixed deck, no randomization or persistence. #status never changes. No personal learning record.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
