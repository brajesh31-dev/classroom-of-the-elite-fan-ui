# Room Seats: visual system and customization

[Stylesheet](../room-seats.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Seat grid uses repeat four minmax(0,1fr) square buttons and common pressed styling. Ensure selection name remains aligned with pressed visual state after changing CSS and at narrow widths. Keep visible index, focus outline and count.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Array length is selected rows ×4. A seat click negates the indexed boolean and redraws all cards; summary is total minus truthy occupied values. Increasing rows appends unset/open entries; decreasing truncates tail values permanently, not saved separately. Reset empties model then reapplies current row count. No occupant identity, real seating or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
