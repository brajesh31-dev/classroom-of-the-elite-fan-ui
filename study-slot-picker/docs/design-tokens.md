# Study Slot Picker: visual system and customization

[Stylesheet](../study-slot-picker.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Slot cards present full visible button text and common aria-pressed accent. Keep disabled states visually distinguishable but do not use color alone; text and count expose current choices. Purple-brown accent #74515b; no timeline graph.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed local half-hour sample slots at minutes 900–930,920–950,960–990,990–1020. Fixed conflict window is930–960. Strict interval overlap (start<other end and end>other start) excludes touching endpoints; the second slot overlaps fixed window and is disabled, while first, third and fourth are compatible. Private Set tracks selected indices; selected choices can always deselect. Clear removes all. No actual schedule, attendance or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
