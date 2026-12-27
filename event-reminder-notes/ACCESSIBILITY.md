# Accessibility: Event Reminder Notes

Date input uses browser native date semantics; Remove name includes note text. Duplicate names can require card context. Rebuilt list does not explicitly restore focus after removal.

### Native structure

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#note` | `HTMLInputElement` | click Add reads trimmed text, maxlength 60 |
| `#date` | `HTMLInputElement` | click Add reads native ISO date |
| `#add` | `HTMLButtonElement` | click: append valid note |
| `#notes` | `HTMLDivElement` | generated Remove buttons |

Use Tab to move between actual native controls; use arrow keys for ranges or select options and Enter/Space for buttons according to browser semantics. Avoid asserting that the summary is announced automatically: the source has a separate status paragraph but the strip summary is not explicitly a live region. Confirm the visible outcome after each interaction.

### Responsive and motion review

The source uses a two-column spread and work panel, switching to one column at 660px. Buttons retain visible focus outlines and minimum 44px dimensions in shared CSS, subject to component-specific overrides. Reduced-motion CSS disables transitions, animation and smooth scroll. Test at 930, 390 and 320 CSS pixels, keyboard-only and reduced motion; check every generated button and retained focus after redraw. These are review requirements, not a claim of complete WCAG conformance.

[Source markup](index.html) · [Styles](event-reminder-notes.css) · [Testing](TESTING.md)
