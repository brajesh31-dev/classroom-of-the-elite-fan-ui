# Classroom of the Elite IV – Unofficial Academic Club Fair Folio

![Existing source-gallery folio cover](art/diary-cover.webp)

> **25 functional controls · 4 chapters · no runtime dependencies**  
> A maroon, brass and warm-paper academic folio for fictional campus club activities, arithmetic, study logistics and decorative print. Independent fan project, not endorsed or affiliated. Original software only under MIT; the existing fan-inspired imagery and anime IP are excluded from that permission and from the verified code-only archives.

## Contents

- [Quick start](#quick-start)
- [Component directory](#component-directory)
- [Worked control recipes](#worked-control-recipes)
- [Architecture and embedding](#architecture-and-embedding)
- [Distribution boundary](#distribution-boundary)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance and support](#governance-and-support)

## Quick start

Use the existing source gallery to explore its 25 real controls. Each chapter is an independent static page with its own native inputs, runtime and stylesheet. The source project contains 26 existing WebP illustrations; these remain source-gallery assets, not package content.

Run a localhost static server from the repository checkout:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080 in a browser. Type a search query, choose a chapter category, select Try chapter and operate the live panel, or follow Open standalone. The preview is a same-origin iframe with its own document, not a static screenshot. Selecting a new chapter starts its independent page state again. The standalone pages can also be opened directly. No account, server-side model or runtime dependency is required.

The folio is deliberately fictional: no real student records, surveillance, hierarchy scoring, real payments, event notifications, reservations or physical print execution. Keep examples synthetic. Read [Privacy](PRIVACY.md) before embedding in any host environment.

## Component directory

The gallery has seven Points & budget, seven Study & library, six Campus print and five Decorative design controls. The package column records individually verified public GitHub package versions. Public npm submission is deferred. Each eligible component's published GitHub identity uses the scope and name in the source manifest; the verified umbrella does not contain held code.

| Chapter | Control | Local model | Verified GitHub code-only status |
|---|---|---|---|
| Points & budget | [Club Fair Budget](club-fair-budget/) | Distribute 120 fictional shared points across four illustrated club project cards. Respect project caps, make changes transparent and undo allocations. | Source-only: artwork and names |
| Points & budget | [Expense Slips](expense-slips/) | Enter fictional expense line items and calculate their total, with removal. | @brajesh31-dev/classroomelite-expense-slips@0.1.0 (GitHub verified) |
| Points & budget | [Equal Share](equal-share/) | Divide invented club points equally among project groups and show whole-point remainder. | @brajesh31-dev/classroomelite-equal-share@0.1.0 (GitHub verified) |
| Points & budget | [Stationery Order](stationery-order/) | Set sample order quantities for three stationery items and compute an invented points subtotal. | @brajesh31-dev/classroomelite-stationery-order@0.1.0 (GitHub verified) |
| Points & budget | [Estimate Compare](estimate-compare/) | Compare two fictional event estimates by category and calculate their points difference. | @brajesh31-dev/classroomelite-estimate-compare@0.1.0 (GitHub verified) |
| Points & budget | [Print Quantity](print-quantity/) | Calculate the sheets needed to print fictional programs, with single or double-sided layout. | @brajesh31-dev/classroomelite-print-quantity@0.1.0 (GitHub verified) |
| Points & budget | [Ticket Reconcile](ticket-reconcile/) | Reconcile a sample club fair ticket inventory: issued, returned and remaining counts. | @brajesh31-dev/classroomelite-ticket-reconcile@0.1.0 (GitHub verified) |
| Study & library | [Catalog Index](catalog-index/) | Search sample books by title or author and sort by catalog code. | @brajesh31-dev/classroomelite-catalog-index@0.1.0 (GitHub verified) |
| Study & library | [Lecture Markers](lecture-markers/) | Tag sample lecture notes by topic and toggle completed markers. | @brajesh31-dev/classroomelite-lecture-markers@0.1.0 (GitHub verified) |
| Study & library | [Study Slot Picker](study-slot-picker/) | Select optional fictional study slots, detect overlaps with existing sample session and summarize valid selections. | @brajesh31-dev/classroomelite-study-slot-picker@0.1.0 (GitHub verified) |
| Study & library | [Proofread Counter](proofread-counter/) | Calculate live sample text words, characters and lines, with reset. | @brajesh31-dev/classroomelite-proofread-counter@0.1.0 (GitHub verified) |
| Study & library | [Vocabulary Flips](vocabulary-flips/) | Review fictional stationery vocabulary, flip a card to reveal a definition and mark learned terms. | @brajesh31-dev/classroomelite-vocabulary-flips@0.1.0 (GitHub verified) |
| Study & library | [Room Seats](room-seats/) | Mark fictional shared study-room seats as open or occupied without recording names. | @brajesh31-dev/classroomelite-room-seats@0.1.0 (GitHub verified) |
| Study & library | [Brochure Columns](brochure-columns/) | Adjust a mock club brochure column count and gutter; visualize actual CSS print layout. | @brajesh31-dev/classroomelite-brochure-columns@0.1.0 (GitHub verified) |
| Campus print | [Exhibit Labels](exhibit-labels/) | Create local fictional exhibit labels with category and text, then export the list as JSON. | @brajesh31-dev/classroomelite-exhibit-labels@0.1.0 (GitHub verified) |
| Campus print | [Index Dividers](index-dividers/) | Arrange fictional index divider names in a custom ordered list using accessible up/down buttons. | @brajesh31-dev/classroomelite-index-dividers@0.1.0 (GitHub verified) |
| Campus print | [Timetable Overlap](timetable-overlap/) | Compare two sample classroom timetable windows and display occupied overlap. | @brajesh31-dev/classroomelite-timetable-overlap@0.1.0 (GitHub verified) |
| Campus print | [Event Reminder Notes](event-reminder-notes/) | Add local sample event notes with due dates, show chronological order and remove notes; no external alerts. | @brajesh31-dev/classroomelite-event-reminder-notes@0.1.0 (GitHub verified) |
| Campus print | [Supply Kits](supply-kits/) | Calculate mock shared craft-kit supplies from group count and per-kit quantities. | @brajesh31-dev/classroomelite-supply-kits@0.1.0 (GitHub verified) |
| Campus print | [Brass Grid](brass-grid/) | Create a decorative line design by adjusting horizontal and vertical grid density. | @brajesh31-dev/classroomelite-brass-grid@0.1.0 (GitHub verified) |
| Decorative design | [Maroon Swatches](maroon-swatches/) | Compare two decorative ink swatches and adjust their relative split proportion. | @brajesh31-dev/classroomelite-maroon-swatches@0.1.0 (GitHub verified) |
| Decorative design | [Paper Pairs](paper-pairs/) | Match four decorative pattern pairs in a small keyboard-operable memory puzzle. | @brajesh31-dev/classroomelite-paper-pairs@0.1.0 (GitHub verified) |
| Decorative design | [Club Emblem](club-emblem/) | Design an abstract fictional club badge by choosing geometry, accent and initials; no official logos. | @brajesh31-dev/classroomelite-club-emblem@0.1.0 (GitHub verified) |
| Decorative design | [Poster Scale](poster-scale/) | Resize an abstract rectangular poster while preserving its chosen aspect ratio and calculate dimensions. | @brajesh31-dev/classroomelite-poster-scale@0.1.0 (GitHub verified) |
| Decorative design | [Program Fold](program-fold/) | Preview decorative fold guides for two, three or four panels. | @brajesh31-dev/classroomelite-program-fold@0.1.0 (GitHub verified) |

## Worked control recipes

These reproduce the native interactions and expected output in the current source and baseline tests. They are instructions for reproduction, not a claim that a new verification run has passed.

### Club Fair Budget

![Existing Club Fair Budget folio illustration](club-fair-budget/assets/club-fair-budget.webp)

**Try:** Add 10, then 30 to Library; another 30 is rejected. Add 30 to Design, then Undo.

**Expected:** 40/120 after first two additions; cap rejection does not change totals; Undo restores 40 after the 70 total.

**Model:** The four project caps are 40, 50, 40 and 50, with a shared limit of 120. Undo is an in-memory snapshot and reset clears history. No student ranking. See the [standalone source](club-fair-budget/index.html), [runtime](club-fair-budget/club-fair-budget.js) and [style](club-fair-budget/club-fair-budget.css).

### Expense Slips

![Existing Expense Slips folio illustration](expense-slips/assets/expense-slips.webp)

**Try:** Add default Paper, then Labels at 5 points; remove Paper.

**Expected:** 17 POINTS TOTAL, then 5 POINTS TOTAL.

**Model:** Trim label; only integer points 1 through 200 are accepted. The array is rebuilt as rows and the total is recalculated, not an external ledger. See the [standalone source](expense-slips/index.html), [runtime](expense-slips/expense-slips.js) and [style](expense-slips/expense-slips.css).

### Equal Share

![Existing Equal Share folio illustration](equal-share/assets/equal-share.webp)

**Try:** Set points to 53 and groups to 5.

**Expected:** 10 EACH; 3 points unallocated.

**Model:** Uses floor division and remainder. Keep group count within the native input range; this demo is not an allocation authority. See the [standalone source](equal-share/index.html), [runtime](equal-share/equal-share.js) and [style](equal-share/equal-share.css).

### Stationery Order

![Existing Stationery Order folio illustration](stationery-order/assets/stationery-order.webp)

**Try:** Set the first quantity to 5, then 21.

**Expected:** 58 fictional points, then Choose quantities 0–20.

**Model:** Notebook, pencil and card sample weights are 8, 2 and 3; invalid input changes message without updating stale visual rows. See the [standalone source](stationery-order/index.html), [runtime](stationery-order/stationery-order.js) and [style](stationery-order/stationery-order.css).

### Estimate Compare

![Existing Estimate Compare folio illustration](estimate-compare/assets/estimate-compare.webp)

**Try:** Set estimate A to 90.

**Expected:** B LOWER and 5 point difference.

**Model:** Native progress bars compare sample estimates; difference is absolute, with explicit equal state. See the [standalone source](estimate-compare/index.html), [runtime](estimate-compare/estimate-compare.js) and [style](estimate-compare/estimate-compare.css).

### Print Quantity

![Existing Print Quantity folio illustration](print-quantity/assets/print-quantity.webp)

**Try:** Observe initial duplex state; turn duplex off.

**Expected:** 60 sheets, then 100 sheets.

**Model:** Round page count upward per copy for duplex before multiplying. Pages 1–40 and copies 1–200, both integers. See the [standalone source](print-quantity/index.html), [runtime](print-quantity/print-quantity.js) and [style](print-quantity/print-quantity.css).

### Ticket Reconcile

![Existing Ticket Reconcile folio illustration](ticket-reconcile/assets/ticket-reconcile.webp)

**Try:** Observe initial remaining count; set returned to 40.

**Expected:** 70 LEFT, then INVALID COUNTS.

**Model:** Stock left equals stock minus issued plus returned; returns cannot exceed issued, issued cannot exceed stock; stock 1–300. See the [standalone source](ticket-reconcile/index.html), [runtime](ticket-reconcile/ticket-reconcile.js) and [style](ticket-reconcile/ticket-reconcile.css).

### Catalog Index

![Existing Catalog Index folio illustration](catalog-index/assets/catalog-index.webp)

**Try:** Search Mori; choose Code order.

**Expected:** 2 BOOKS, first entry includes A09.

**Model:** Case-insensitive query matches joined title, author and code; sorting by title or code; synthetic sample catalog only. See the [standalone source](catalog-index/index.html), [runtime](catalog-index/catalog-index.js) and [style](catalog-index/catalog-index.css).

### Lecture Markers

![Existing Lecture Markers folio illustration](lecture-markers/assets/lecture-markers.webp)

**Try:** Add default note, complete Paper composition, then filter Math.

**Expected:** 1/1 COMPLETE, then 0/0 COMPLETE.

**Model:** Completion counts use filtered subset; completion toggles without deleting notes. See the [standalone source](lecture-markers/index.html), [runtime](lecture-markers/lecture-markers.js) and [style](lecture-markers/lecture-markers.css).

### Study Slot Picker

![Existing Study Slot Picker folio illustration](study-slot-picker/assets/study-slot-picker.webp)

**Try:** Try disabled Art, select Literature and Music, then Clear.

**Expected:** Art disabled; 2 SELECTED; then 0 SELECTED.

**Model:** A sample fixed interval 15:30–16:00 blocks overlapping choices; adjacent intervals may touch without overlap. See the [standalone source](study-slot-picker/index.html), [runtime](study-slot-picker/study-slot-picker.js) and [style](study-slot-picker/study-slot-picker.css).

### Proofread Counter

![Existing Proofread Counter folio illustration](proofread-counter/assets/proofread-counter.webp)

**Try:** Enter One two three, then clear.

**Expected:** Words · 3, then Words · 0.

**Model:** Whitespace-token words, Unicode code points as characters, newline-delimited lines. Reset restores A quiet classroom. Not a language parser. See the [standalone source](proofread-counter/index.html), [runtime](proofread-counter/proofread-counter.js) and [style](proofread-counter/proofread-counter.css).

### Vocabulary Flips

![Existing Vocabulary Flips folio illustration](vocabulary-flips/assets/vocabulary-flips.webp)

**Try:** Flip first card, mark learned, press Next.

**Expected:** A sheet folded once; 1/4 LEARNED; next term Imprint.

**Model:** Four stationery definitions, Set of learned indices and cyclic navigation; next resets revealed side. See the [standalone source](vocabulary-flips/index.html), [runtime](vocabulary-flips/vocabulary-flips.js) and [style](vocabulary-flips/vocabulary-flips.css).

### Room Seats

![Existing Room Seats folio illustration](room-seats/assets/room-seats.webp)

**Try:** Toggle Seat 1, change rows to 3, then Reset.

**Expected:** 7 OPEN, then 11 OPEN, then 12 OPEN.

**Model:** Four seats per row; occupied state is boolean, no names or booking. Resize truncates state when reducing rows. See the [standalone source](room-seats/index.html), [runtime](room-seats/room-seats.js) and [style](room-seats/room-seats.css).

### Brochure Columns

![Existing Brochure Columns folio illustration](brochure-columns/assets/brochure-columns.webp)

**Try:** Choose 3 columns and 20 gap.

**Expected:** 3 COLUMNS · 20 PX, actual columnCount is 3.

**Model:** Changes CSS columnCount and columnGap, not a print file or printer command. See the [standalone source](brochure-columns/index.html), [runtime](brochure-columns/brochure-columns.js) and [style](brochure-columns/brochure-columns.css).

### Exhibit Labels

![Existing Exhibit Labels folio illustration](exhibit-labels/assets/exhibit-labels.webp)

**Try:** Add default Paper designs, then remove it.

**Expected:** 1 LABELS, then 0 LABELS.

**Model:** Nonempty trimmed text and category form records with keys n and c; Export downloads exhibit-labels.json locally. See the [standalone source](exhibit-labels/index.html), [runtime](exhibit-labels/exhibit-labels.js) and [style](exhibit-labels/exhibit-labels.css).

### Index Dividers

![Existing Index Dividers folio illustration](index-dividers/assets/index-dividers.webp)

**Try:** Move Books up, then reset.

**Expected:** Books / Art prefix, then Art / Books prefix.

**Model:** Adjacent entries swap; endpoint move buttons disabled; focus is restored after reorder. See the [standalone source](index-dividers/index.html), [runtime](index-dividers/index-dividers.js) and [style](index-dividers/index-dividers.css).

### Timetable Overlap

![Existing Timetable Overlap folio illustration](timetable-overlap/assets/timetable-overlap.webp)

**Try:** Observe initial overlap, change third time to 14:30.

**Expected:** 15 min overlap, then 0 min overlap.

**Model:** Max of zero and min(end) minus max(start), same-day only; invalid reversed times show Check times. See the [standalone source](timetable-overlap/index.html), [runtime](timetable-overlap/timetable-overlap.js) and [style](timetable-overlap/timetable-overlap.css).

### Event Reminder Notes

![Existing Event Reminder Notes folio illustration](event-reminder-notes/assets/event-reminder-notes.webp)

**Try:** Add default, add Prepare labels dated 2026-06-01, then remove it.

**Expected:** Prepare labels first in date order; 1 NOTES after removal.

**Model:** Local in-memory date/text pairs; sorting does not impose external reminder or calendaring behavior. See the [standalone source](event-reminder-notes/index.html), [runtime](event-reminder-notes/event-reminder-notes.js) and [style](event-reminder-notes/event-reminder-notes.css).

### Supply Kits

![Existing Supply Kits folio illustration](supply-kits/assets/supply-kits.webp)

**Try:** Set 8 kits, then paper quantity 4.

**Expected:** 40 TOTAL ITEMS, then 48 TOTAL ITEMS.

**Model:** Multiplication for paper and cards separately and combined; no order placed or stock system. See the [standalone source](supply-kits/index.html), [runtime](supply-kits/supply-kits.js) and [style](supply-kits/supply-kits.css).

### Brass Grid

![Existing Brass Grid folio illustration](brass-grid/assets/brass-grid.webp)

**Try:** Set columns 6 and rows 5.

**Expected:** 30 CELLS, 13 SVG lines.

**Model:** Draws both boundary lines, so count is c+r+2. Generated local geometry, not image replacement. See the [standalone source](brass-grid/index.html), [runtime](brass-grid/brass-grid.js) and [style](brass-grid/brass-grid.css).

### Maroon Swatches

![Existing Maroon Swatches folio illustration](maroon-swatches/assets/maroon-swatches.webp)

**Try:** Set split 65 and first color #123456.

**Expected:** 65% / 35%; summary includes #123456.

**Model:** CSS gradient uses a hard stop at split with uppercase textual hex values. See the [standalone source](maroon-swatches/index.html), [runtime](maroon-swatches/maroon-swatches.js) and [style](maroon-swatches/maroon-swatches.css).

### Paper Pairs

![Existing Paper Pairs folio illustration](paper-pairs/assets/paper-pairs.webp)

**Try:** Choose Patterns 1 and 6, then Reset.

**Expected:** 1/4 MATCHED, then 0/4 MATCHED.

**Model:** Fixed ordering of four pairs. Unmatched pair requires Hide; known matches remain disabled until reset. See the [standalone source](paper-pairs/index.html), [runtime](paper-pairs/paper-pairs.js) and [style](paper-pairs/paper-pairs.css).

### Club Emblem

![Existing Club Emblem folio illustration](club-emblem/assets/club-emblem.webp)

**Try:** Select Diamond and type ART.

**Expected:** DIAMOND · ART and one polygon.

**Model:** Circle, diamond or square with supplied initials inserted as SVG text. Abstract geometry only. See the [standalone source](club-emblem/index.html), [runtime](club-emblem/club-emblem.js) and [style](club-emblem/club-emblem.css).

### Poster Scale

![Existing Poster Scale folio illustration](poster-scale/assets/poster-scale.webp)

**Try:** Choose ratio 2 and width 80.

**Expected:** 80 × 40.0 units.

**Model:** Width uses percentage in preview and height by division; units are decorative, not calibrated print dimensions. See the [standalone source](poster-scale/index.html), [runtime](poster-scale/poster-scale.js) and [style](poster-scale/poster-scale.css).

### Program Fold

![Existing Program Fold folio illustration](program-fold/assets/program-fold.webp)

**Try:** Choose 4 panels.

**Expected:** 4 PANELS · 3 GUIDES and three SVG lines.

**Model:** Actual options 2, 3, 4; evenly spaced internal vertical guide count n−1; shade changes rectangle fill. See the [standalone source](program-fold/index.html), [runtime](program-fold/program-fold.js) and [style](program-fold/program-fold.css).

## Architecture and embedding

    Gallery search and category selection
                     |
                     v
        Chapter card -> same-origin iframe
                     |
                     v
        Existing native HTML inputs / buttons
                     |
                 input / change / click
                     |
                     v
        IIFE local state and derived arithmetic
                     |
             DOM text / progress / SVG / CSS
                     |
           visible summary; optional local JSON

The scripts are immediately invoked functions, not framework components, imported runtime functions, custom elements or CustomEvent APIs. They query document-global IDs and sometimes all inputs in the document. Host a single compatible control per isolated document; do not paste multiple examples into one DOM. Candidate code-only packages require consumer-supplied compatible markup and any independently cleared artwork. Read [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) and [Package boundary](docs/PACKAGES.md).

## Distribution boundary

The existing source manifests historically list full demo pages, art folders, JavaScript and CSS. The existing local archive script checks that historical illustrated archive shape. That is neither clearance to redistribute fan art nor evidence of registry availability.

The verified separate v0.1.0 strict code-only distribution includes 24 audited generic JS/CSS controls and one umbrella. Club Fair Budget is source-only: its CSS directly references the portrait atlas and its JavaScript includes franchise names. No artwork, HTML, fan names or project branding strings beyond approved package identity and necessary attribution, example pages or generated substitute art are included in the verified GitHub payloads. All reviewed runtime paths passed exact-source allowlist and independent installation checks.

GitHub Packages and named release artifacts are separate verification targets; public npm staging is deferred. An archive built and installed locally does not mean it is staged or downloadable from a registry. The personal and organization npm identities and GitHub organization identity are distinct destinations. See [Release](docs/RELEASE.md) for gates and [Package boundary](docs/PACKAGES.md) for payload rules.

## Verification and accessibility

The existing [component suite](tools/test-components.cjs) defines one native interaction scenario per component at 930, 390 and 320 pixels; it also checks illustration decoding, page errors and horizontal overflow. The [gallery suite](tools/test-gallery.cjs) checks category and search filtering, iframe operation, reset-like fresh navigation, and iframe fit at the same widths. The reduced-motion context is used for the narrowest viewport. Existing tests do not constitute a full accessibility certification.

Run using a locally available Playwright installation and Chromium:

    node tools/verify-all.cjs

Optional targeted source tests:

    TEST_ONLY=expense-slips,program-fold node tools/test-components.cjs

The old [source archive script](tools/verify-pack.sh) tests illustrated source manifests, not strict candidate payloads. Do not confuse it with separate allowlisted offline archive, installed-runtime provenance, and security checks. See [Testing](docs/TESTING.md) for evidence levels and [Accessibility](docs/ACCESSIBILITY.md) for keyboard, focus and visual-state audit guidance.

## Governance and support

- [Design system](DESIGN.md): print-inspired hierarchy and responsive states.
- [Contribution](CONTRIBUTING.md): reproduce with synthetic data, inspect source, test, document, preserve provenance.
- [Security](SECURITY.md): report real vulnerabilities privately where available; no secrets or student data in reports.
- [Privacy](PRIVACY.md): no external calendar, transaction or tracking capability in the current models.
- [Support](SUPPORT.md): distinguish gallery problems, host markup integration and actual distribution status.
- [Code of conduct](CODE_OF_CONDUCT.md): respectful, focused participation.
- [Notice](NOTICE.md) and [MIT software license](LICENSE): no rights transfer in third-party characters or illustrations.
- [Change log](CHANGELOG.md): verified milestones only.

This independent folio is not an official product of the anime's rights holders. Original source-gallery illustrations are retained for the source project; MIT is not a blanket artwork license.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified public GitHub package versions and named prereleases and all 75 matching release attachments. 50 scope-specific public npm archive variants are prepared offline (not submitted). 26 canonical Pages routes were generated and deployed; direct public sitemap initially timed out, with direct-route availability not established at that checkpoint.

    npm install @brajesh31-dev/classroom-of-the-elite-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
