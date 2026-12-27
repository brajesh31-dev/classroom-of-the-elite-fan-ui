# Accessibility: Equal Share

Native labelled sliders; each card explicitly states project ordinal and share, remainder is textual.

### Native structure

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#points` | `HTMLInputElement` | input: 0–120, default 47 |
| `#groups` | `HTMLInputElement` | input: 2–8, default 4 |

Use Tab to move between actual native controls; use arrow keys for ranges or select options and Enter/Space for buttons according to browser semantics. Avoid asserting that the summary is announced automatically: the source has a separate status paragraph but the strip summary is not explicitly a live region. Confirm the visible outcome after each interaction.

### Responsive and motion review

The source uses a two-column spread and work panel, switching to one column at 660px. Buttons retain visible focus outlines and minimum 44px dimensions in shared CSS, subject to component-specific overrides. Reduced-motion CSS disables transitions, animation and smooth scroll. Test at 930, 390 and 320 CSS pixels, keyboard-only and reduced motion; check every generated button and retained focus after redraw. These are review requirements, not a claim of complete WCAG conformance.

[Source markup](index.html) · [Styles](equal-share.css) · [Testing](TESTING.md)
