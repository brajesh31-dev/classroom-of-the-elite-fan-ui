# Accessibility: Maroon Swatches

Labelled native color wells and range; ratio and hex text describe the state independently of color perception.

### Native structure

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#left` | `HTMLInputElement` | input: native color #812d48 |
| `#right` | `HTMLInputElement` | input: native color #f6edda |
| `#split` | `HTMLInputElement` | input: 0–100 default 50 |

Use Tab to move between actual native controls; use arrow keys for ranges or select options and Enter/Space for buttons according to browser semantics. Avoid asserting that the summary is announced automatically: the source has a separate status paragraph but the strip summary is not explicitly a live region. Confirm the visible outcome after each interaction.

### Responsive and motion review

The source uses a two-column spread and work panel, switching to one column at 660px. Buttons retain visible focus outlines and minimum 44px dimensions in shared CSS, subject to component-specific overrides. Reduced-motion CSS disables transitions, animation and smooth scroll. Test at 930, 390 and 320 CSS pixels, keyboard-only and reduced motion; check every generated button and retained focus after redraw. These are review requirements, not a claim of complete WCAG conformance.

[Source markup](index.html) · [Styles](maroon-swatches.css) · [Testing](TESTING.md)
