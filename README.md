# Classroom of the Elite IV – Unofficial Fan UI

25 independent functional campus club fair, points arithmetic, library, study and decorative print controls. Inspired by [Classroom of the Elite IV](https://you-zitsu.com/character.html), ranked #4 in [Anime Corner Spring 2026 Anime of the Season](https://animecorner.me/spring-2026-anime-of-the-season-rankings/). This is an unofficial, non-endorsed fan project. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated illustrations, no official images, frames or copied manga. Mock fictional data only; no personal records, surveillance, hierarchy scoring, real transactions or external actions.

Open index.html in a browser using a local server. Each component also works directly from its folder with no network or dependencies.

## Components

- [Club Fair Budget](club-fair-budget/): Distribute 120 fictional shared points across four illustrated club project cards. Respect project caps, make changes transparent and undo allocations.
- [Expense Slips](expense-slips/): Enter fictional expense line items and calculate their total, with removal.
- [Equal Share](equal-share/): Divide invented club points equally among project groups and show whole-point remainder.
- [Stationery Order](stationery-order/): Set sample order quantities for three stationery items and compute an invented points subtotal.
- [Estimate Compare](estimate-compare/): Compare two fictional event estimates by category and calculate their points difference.
- [Print Quantity](print-quantity/): Calculate the sheets needed to print fictional programs, with single or double-sided layout.
- [Ticket Reconcile](ticket-reconcile/): Reconcile a sample club fair ticket inventory: issued, returned and remaining counts.
- [Catalog Index](catalog-index/): Search sample books by title or author and sort by catalog code.
- [Lecture Markers](lecture-markers/): Tag sample lecture notes by topic and toggle completed markers.
- [Study Slot Picker](study-slot-picker/): Select optional fictional study slots, detect overlaps with existing sample session and summarize valid selections.
- [Proofread Counter](proofread-counter/): Calculate live sample text words, characters and lines, with reset.
- [Vocabulary Flips](vocabulary-flips/): Review fictional stationery vocabulary, flip a card to reveal a definition and mark learned terms.
- [Room Seats](room-seats/): Mark fictional shared study-room seats as open or occupied without recording names.
- [Brochure Columns](brochure-columns/): Adjust a mock club brochure column count and gutter; visualize actual CSS print layout.
- [Exhibit Labels](exhibit-labels/): Create local fictional exhibit labels with category and text, then export the list as JSON.
- [Index Dividers](index-dividers/): Arrange fictional index divider names in a custom ordered list using accessible up/down buttons.
- [Timetable Overlap](timetable-overlap/): Compare two sample classroom timetable windows and display occupied overlap.
- [Event Reminder Notes](event-reminder-notes/): Add local sample event notes with due dates, show chronological order and remove notes; no external alerts.
- [Supply Kits](supply-kits/): Calculate mock shared craft-kit supplies from group count and per-kit quantities.
- [Brass Grid](brass-grid/): Create a decorative line design by adjusting horizontal and vertical grid density.
- [Maroon Swatches](maroon-swatches/): Compare two decorative ink swatches and adjust their relative split proportion.
- [Paper Pairs](paper-pairs/): Match four decorative pattern pairs in a small keyboard-operable memory puzzle.
- [Club Emblem](club-emblem/): Design an abstract fictional club badge by choosing geometry, accent and initials; no official logos.
- [Poster Scale](poster-scale/): Resize an abstract rectangular poster while preserving its chosen aspect ratio and calculate dimensions.
- [Program Fold](program-fold/): Preview decorative folding guides for a sample club-program print, comparing two or three panels.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archives. No registry publication.
