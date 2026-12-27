# Supply Kits: visual system and customization

[Stylesheet](../supply-kits.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Uses two .card rows and header summary amid folio layout; brown accent #775135. Preserve distinct units in text instead of using ambiguous colored bars. Keep accessible range focus styling and ensure labels wrap.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three native ranges supply group/kit count n1–20, sheet count p1–10, card count c1–10. Two item rows compute n*p sheets and n*c cards; aggregate n*(p+c) items. Default5,3,2 gives15 sheets,10 cards,25 total. This is a mock arithmetic model not real supply ordering or craft procedure.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
