# Academic club fair folio

Maroon ink, brass lines and warm academic paper form a restrained print brochure. The hero distributes a shared fictional 120-point club budget across four illustrated project cards, displays project caps and remaining funds, records transparent changes and supports undo, keyboard focus and reduced motion. No individual ranking or real student data. Every chapter has original feature-specific illustrated art and an independent working local model. Native controls, accessible labels and responsive layouts tested at 930, 390 and 320 pixels.

## Visual grammar

The existing gallery uses large Georgia headings and an academic-paper composition with compact monospaced folio labels. Each chapter has a feature-specific illustration followed by a model and an independent control column. The warm cream panels and maroon accent distinguish readable controls from decorative art. Brass double lines, ruled paper and offset borders communicate the desk-folio metaphor without adding a runtime graphics dependency.

Source CSS uses warm paper (#f6edda), cream (#fff9eb), ink (#302932), maroon (#812d48) and brass (#bc9861). Existing historical custom property names include --jade even when the value is maroon. Treat names as implementation details, not a universal design-token API.

At widths under 660px the standalone spreads and work grid collapse to one column; text moves ahead of illustration. Native buttons generally have a 44px minimum size, focus-visible outlines, disabled appearance and pressed state styling. A reduced-motion rule removes transitions and animation. Gallery preview scroll respects motion preference. Preserve textual outcomes rather than expressing cap failures, matching, selection or occupied state only with color.

## Functional state before decoration

Budget models summarize arithmetic, room seats express occupation with native pressed buttons, paper pairs exposes numbered buttons, and decorative controls produce actual CSS or SVG geometry. Test the result before claiming fidelity to the illustration. Do not replace functional models with static image cards. Existing source fan imagery is not a redistributable package asset; generic code-only consumers provide their own authorized presentation. See [Accessibility](docs/ACCESSIBILITY.md) and [Architecture](docs/ARCHITECTURE.md).
