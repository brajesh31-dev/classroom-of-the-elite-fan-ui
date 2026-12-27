# Design and tokens: Catalog Index

Cards preserve each title · author · code as one line of literal text; source art is separate.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](catalog-index.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Filters four fixed title/author/code tuples by case-insensitive substring of their joined fields, then sorts by title or code using localeCompare. Each match becomes one card.

Use native search and sort controls; summary gives match count; cards contain text only and are not clickable. Empty results have count zero.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
