# Design and tokens: Index Dividers

Ordered rows show names plus paired direction controls; display and order derive from the same array.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](index-dividers.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Initial names Art, Books, Music, Language. Up/Down swaps neighboring items, boundary buttons disabled. Reset restores initial order; summary joins with slash.

Named native movement buttons and disabled boundaries support keyboard reordering. Read updated summary and check focus when a moved item reaches an edge.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
