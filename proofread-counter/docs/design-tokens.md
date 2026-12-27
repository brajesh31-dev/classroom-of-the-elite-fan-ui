# Proofread Counter: visual system and customization

[Stylesheet](../proofread-counter.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Preview uses white-space:pre-wrap and the paper panel preserves visual line breaks; metrics are a card stack with labels. Georgia display heading and maroon accent, native textarea resizable vertically. Retain text wrapping for long tokens and review zoom.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Input string is copied verbatim to #preview using textContent. Word count is trimmed whitespace-delimited tokens; character count uses Array.from(s).length (Unicode code points, not graphemes or bytes). Line count is 0 for empty, otherwise split on newline. Runtime reconstructs exactly three cards in Words, Characters, Lines order. No semantic proofreading, grading, persistence or external processing.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
