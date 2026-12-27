# Design and tokens: Estimate Compare

Native progress visual fraction is supplementary to distinct A/B numeric labels.

The actual stylesheet defines shared paper #f6edda, cream #fff9eb, ink #302932, maroon --red #812d48 and brass --gold #bc9861. Component --jade is declared again near the end; inspect the final cascade in [source CSS](estimate-compare.css) instead of assuming the shared root value wins. Georgia display headings contrast with Arial controls and monospace labels. Folio borders, small offsets and the header's brass rule preserve the academic print theme.

### State and layout

Two independent ranges update two native progress indicators capped at 150 and calculate absolute difference. Summary is EQUAL, A LOWER or B LOWER.

Both sliders labelled and each card visibly identifies estimate and value. Progress elements lack an explicit accessible name in baseline; add names in a downstream accessible adapter if reusing markup.

The work and spread grids collapse to one column at 660px. Keep text wrapping and visible native labels; do not substitute decorative imagery for numeric or text outcomes. Reduced-motion rule disables transitions, including the shared hover lift. Verify actual contrast and narrow widths in the intended host rather than inferring a standard compliance rating from tokens.

[Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
