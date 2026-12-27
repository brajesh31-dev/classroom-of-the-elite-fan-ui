# Paper Pairs: visual system and customization

[Stylesheet](../paper-pairs.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

The four-column grid uses minmax(0,1fr), aspect-ratio:1 and 24px symbols. Disabled styling communicates unavailable state but the names and count are meaningful without color. Test square buttons at mobile width before changing typography.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

An eight-entry fixed motif deck is arranged 4×2. Private open and done arrays hold card indices. Selecting an enabled hidden card appends its index; when two match, both move into done and open empties. Otherwise the two remain visible and all eight buttons become disabled until Hide unmatched cards. Matched indices are retained until Reset. Summary is done.length / 2 over four; there is no move counter or timer.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
