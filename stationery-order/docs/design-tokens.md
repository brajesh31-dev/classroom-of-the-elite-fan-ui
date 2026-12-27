# Stationery Order: visual system and customization

[Stylesheet](../stationery-order.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Each item is a .card in .cards, with .display for total. Brown accent (#775135), high-contrast text independent of artwork; preserve labels and wrap so values stay visible. No real checkout design or data collection.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Reads three native quantity fields as numbers with fixed fictional point weights8,2,3 for notebook, pencil, card. All must be whole 0–20; computes per-row products and dot-product total. Default quantities2,3,4 produce 34 fictional points. This is original arithmetic model only: no purchase, currency, actual inventory, payment or financial advice.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
