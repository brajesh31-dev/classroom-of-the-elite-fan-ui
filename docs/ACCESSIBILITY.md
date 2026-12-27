# Accessibility and interaction review

The folio uses native buttons, number/range/color/date inputs, selects, textarea, labels, progress and SVG. It intentionally couples visible summaries to actual control state; source styles contain focus-visible outlines, pressed/disabled appearance and reduced-motion overrides. These conventions help access but do not establish formal accessibility conformance.

## Keyboard and focus

Tab through each standalone panel at desktop and narrow viewport. Use Enter/Space on buttons, arrows on native ranges/selects as appropriate, and ordinary keyboard text editing. Confirm the focus outline is visible and not obscured. The gallery's Try chapter action focuses the preview heading and each chapter has a titled iframe and standalone link. Use the standalone page if entering/exiting iframe keyboard order is confusing.

Club Fair Budget explicitly restores focused plus/minus after a successful redraw. Index Dividers moves focus to the reordered item's matching direction control. Room Seats restores focus to toggled seat. Other lists rebuild dynamic rows; do not assume focus retention for every component. Check Lecture Markers completion, Expense Slips removal, Paper Pairs and Study Slot Picker for sensible keyboard progression after replacement.

## State and feedback

Compare both textual outcome and native semantic state. Room Seats uses aria-pressed and a label containing occupied/open. Vocabulary Flips marks flip pressed, Study Slot Picker marks selected slots pressed and disables conflicts, Paper Pairs uses numbered labels and disabled revealed/matched buttons. Controls often update a summary that is not necessarily a live region; verify screen-reader announcements rather than assuming all changes are read aloud. The existing #status role=status helps where explicitly updated. Keep messages readable when focus stays on the input.

Use text as well as color for cap errors, disabled choices, count changes, swatch hex values, comparison difference and SVG geometry. Check contrast of muted brass labels and maroon accents against paper, including hover and disabled states. Illustrations are supplementary; all operations should be understandable from labels and native controls, not fan art.

## Layout and motion

At 930, 390 and 320px, verify no horizontal overflow and check 200% browser zoom and long synthetic inputs separately. Reduced-motion preference should suppress CSS animations/transitions and gallery smooth scrolling. Check touch target sizes, reflow of button rows, and SVG resizing. Avoid timed actions that require rapid input. Keep focus behavior visible when card filters hide content.

Document browser, assistive technology, exact chapter/commit, observed issue and expected behavior in a report. Use [Support](../SUPPORT.md); avoid personal data. An installed code-only consumer controls its own markup, labels, document isolation and contrast and therefore needs a separate accessibility review.
