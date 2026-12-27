# Poster Scale: visual system and customization

[Stylesheet](../poster-scale.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Poster is a maroon #812d48 grid with centered content, double brass border, light text and min-height:65px. Its inline aspect ratio and width vary; preserve overflow-wrap and responsive font clamp. Contrast with user overrides requires separate review.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native width range 20–100 stores percentage of available host width, default60. Ratio select values 1,1.5,2 represent width divided by height. The script sets poster style.width to percentage and style.aspectRatio to ratio, while #dims displays w and w/r rounded to one decimal in model units. This is a responsive design illustration, not physical dimensions or output resolution.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
