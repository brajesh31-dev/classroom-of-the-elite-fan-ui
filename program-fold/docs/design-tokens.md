# Program Fold: visual system and customization

[Stylesheet](../program-fold.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

The 240×180 viewBox holds the rect and dashed brass guides; border stroke #812d48, line stroke #a48958 dash 5 4 and width2. Fill is native option. Generic responsive SVG max-height360; review contrast rather than treating chosen fill as accessible proof.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native selects set number of abstract equal panels 2–4 and rectangle fill. Renderer replaces SVG children with a fixed rect 220×140 at (10,20) then n−1 vertical dashed lines from y20 to160 at x=10+220*i/n. Summary counts panels and guides. This schematic is decorative coordinates only; no real manufacturing or fold sequence.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
