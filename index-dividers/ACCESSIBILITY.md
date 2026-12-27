# Accessibility: Index Dividers

Named native movement buttons and disabled boundaries support keyboard reordering. Read updated summary and check focus when a moved item reaches an edge.

### Native structure

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#dividers` | `HTMLDivElement` | generated Up/Down buttons |
| `#reset` | `HTMLButtonElement` | click: restore initial order |

Use Tab to move between actual native controls; use arrow keys for ranges or select options and Enter/Space for buttons according to browser semantics. Avoid asserting that the summary is announced automatically: the source has a separate status paragraph but the strip summary is not explicitly a live region. Confirm the visible outcome after each interaction.

### Responsive and motion review

The source uses a two-column spread and work panel, switching to one column at 660px. Buttons retain visible focus outlines and minimum 44px dimensions in shared CSS, subject to component-specific overrides. Reduced-motion CSS disables transitions, animation and smooth scroll. Test at 930, 390 and 320 CSS pixels, keyboard-only and reduced motion; check every generated button and retained focus after redraw. These are review requirements, not a claim of complete WCAG conformance.

[Source markup](index.html) · [Styles](index-dividers.css) · [Testing](TESTING.md)
