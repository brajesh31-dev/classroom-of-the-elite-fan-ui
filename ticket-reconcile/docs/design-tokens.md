# Ticket Reconcile: visual system and customization

[Stylesheet](../ticket-reconcile.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Cards show Net issued and Stock left in plain text, with maroon accent and header summary. Invalid state has no cards, so do not substitute decorative placeholder as an actual result. Use wrap and sufficient contrast on numeric labels.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three count inputs S stock, I issued and R returned; validates whole nonnegative numbers, 1≤S≤300, I≤S, R≤I. Net issued I−R; stock left S−I+R. Default100,35,5 yields30 net and70 left. Valid output conserves total. Invalid clears count cards, summary INVALID COUNTS. Fictional arithmetic only, not actual event admissions or inventory.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
