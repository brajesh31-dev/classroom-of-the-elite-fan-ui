# Timetable Overlap: visual system and customization

[Stylesheet](../timetable-overlap.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Timeline bars are .bar containing .bar i; margins and widths reflect model percent of one day. Preserve neutral background and textual result. Not a geographic or schedule availability map, and never infer actual coverage solely from colored pixels.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Converts each native same-day HH:MM to minutes after midnight. Requires all finite and ends not earlier than starts; zero-width intervals accepted. Overlap equals max(0,min(endA,endB)−max(startA,startB)). Defaults13:00–14:00 and13:45–15:00 overlap15 min. Two bars render offset=start/1440 and width=duration/1440 percent. No actual event, calendar, overnight, timezone or travel plan.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
