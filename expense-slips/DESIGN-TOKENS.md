# Design and tokens: Expense Slips

Rows use literal item and numeric points; total strip is derived from records.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](expense-slips.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Add reads trimmed item and numeric value; only nonempty item and integer points 1–200 append a record. Redraw totals all records, and Remove splices selected index.

Number input supports keyboard edits, remove labels include item name, total is always text. Duplicate names require row context and redraw may lose focus.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
