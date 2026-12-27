# Design and tokens: Club Emblem

Fixed 220 × 200 SVG; centered cream Georgia text, geometric fill from the color input.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](club-emblem.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Select Circle, Diamond or Square, a native color and up to three initial characters. Redraw replaces the SVG shape and a centered text node; text is uppercased and inserted through textContent.

Shape and color have visible native labels. Uppercase text and chosen shape are reflected in summary; color is not repeated there, so read the color control.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
