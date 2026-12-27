# Design and tokens: Brochure Columns

The paper surface preserves four sample paragraphs; CSS multi-column flow rather than a generated graphic.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](brochure-columns.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Native select and range input update the mock brochure inline CSS columnCount and columnGap on every input, including initialization. Existing paragraph text is not changed.

Native select and range support keyboard navigation; text remains in source DOM order. Avoid interpreting visual column position as tab order.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
