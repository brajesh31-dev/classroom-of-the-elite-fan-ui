# Design and tokens: Lecture Markers

Cards show note and topic; completion is via button text not color alone.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](lecture-markers.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Add trims note, stores topic and done=false. View filters All or topic; generated Complete/Reopen buttons toggle that record. Summary completed/visible counts is relative to current filter.

Native selects and labels, explicit Complete/Reopen names; duplicate text needs context. Toggle redraw does not restore focus, and summary is not inherently live.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
