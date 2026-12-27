# Vocabulary Flips: visual system and customization

[Stylesheet](../vocabulary-flips.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card uses .paper.display and text content; maroon accent and standard button focus styles. Preserve layout while changing typography as longer definitions can wrap. Side is not a CSS transform or animation; aria-pressed communicates flip.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed original term-definition pairs (Folio, Imprint, Margin, Index), current index0–3, flip boolean and learned-index Set. Flip toggles side and updates aria-pressed. Next cycles modulo4 and resets to term side, independently of learned flags. Mark learned adds current index idempotently. Reset clears Set, resets index and side. No grading, external educational or tracking service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
