# Print Quantity: visual system and customization

[Stylesheet](../print-quantity.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Uses large .display sheet result and .paper per-copy detail panel; maroon accent, no graphic stack measurement. Preserve text wrap and readable count at mobile widths; styling cannot validate arithmetic.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Reads page count and copies with unary plus, requires whole pages1–40 and copies1–200. With double-sided checked, per-copy sheets = ceil(pages/2); otherwise pages. Total is per-copy times copies, so odd pages are rounded before multiplying. Default5 pages ×20 copies double-sided gives60 sheets. No printing, actual supplies or imposition service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
