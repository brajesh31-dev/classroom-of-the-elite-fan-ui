# Accessibility: Club Fair Budget

Every generated +/- button has a project-specific accessible name; successful redraw restores focus to the corresponding direction. Undo is disabled when history empty, and progress has a labelled project allocation.

### Native structure

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#amount` | `HTMLSelectElement` | change: selects step 10/20/30 for future clicks |
| `#clubs` | `HTMLDivElement` | generated named allocation buttons |
| `#undo` | `HTMLButtonElement` | click: restore previous successful allocation |
| `#reset` | `HTMLButtonElement` | click: clear all local state |

Use Tab to move between actual native controls; use arrow keys for ranges or select options and Enter/Space for buttons according to browser semantics. Avoid asserting that the summary is announced automatically: the source has a separate status paragraph but the strip summary is not explicitly a live region. Confirm the visible outcome after each interaction.

### Responsive and motion review

The source uses a two-column spread and work panel, switching to one column at 660px. Buttons retain visible focus outlines and minimum 44px dimensions in shared CSS, subject to component-specific overrides. Reduced-motion CSS disables transitions, animation and smooth scroll. Test at 930, 390 and 320 CSS pixels, keyboard-only and reduced motion; check every generated button and retained focus after redraw. These are review requirements, not a claim of complete WCAG conformance.

[Source markup](index.html) · [Styles](club-fair-budget.css) · [Testing](TESTING.md)
