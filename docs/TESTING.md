# Test plan and evidence levels

## Existing source tests

The checked-in test-components.cjs suite carries 25 scenarios (one per existing chapter), each at 930, 390 and 320 pixels. It decodes the image, checks for horizontal overflow, captures page errors and screenshots, and asserts actual visible state or underlying DOM geometry. The narrow viewport uses reduced motion. The gallery suite starts an isolated localhost server, checks 25 cards, hero text, image loading, category filter counts, search results, iframe native actions and auto-fit at the same widths.

    node tools/verify-all.cjs

With a locally installed Playwright and browser available, run source tests. Set PLAYWRIGHT_MODULE if the existing runner needs an explicit installed module path. For a quick targeted source reproduction:

    TEST_ONLY=expense-slips,program-fold node tools/test-components.cjs

The source runner tests source files with file URLs. It does not prove installed package runtime provenance. The gallery suite uses localhost HTTP. Existing source archive script verify-pack.sh installs source manifests expecting HTML and WebP; it is historical source-shape evidence only and may not apply to private source manifest distribution gates.

## Native scenarios and gaps

Use the [worked control recipes](../README.md#worked-control-recipes) for expected transitions. Check allocation cap rejection and undo, invalid ticket counts, integer quantities and source filter counts. For equal share, record quotient and remainder; distinguish a native valid group input from arbitrary programmatic values. For lists, verify add/remove and filtered completion; for Room Seats, verify pressed state and reset. For Index Dividers, check disabled moves and focus after reorder. For Program Fold assert n−1 SVG lines rather than a decorative screenshot. For Paper Pairs test both mismatches requiring Hide and successful matches. For Exhibit Labels verify explicit JSON download with synthetic label/category only; existing baseline tests cover creation/removal, not exported bytes. For Timetable Overlap test same-day ordered intervals; don't infer overnight support.

## Independent strict archive checks

Build exact separate code-only artifacts, inspect allowlist and hashes, install cleanly offline, validate manifest and exports. In browser, test source and actual installed script/CSS separately, require correct HTTP provenance and byte equality. Use authorized source markup/assets as test fixture only, not archive content. Skip Club Fair Budget in installed code-only mode. Record each tested action, state snapshot, package form, commit and digest. Treat declaration compilation and native behavior as separate tests.

## Accessibility and hosted evidence

Keyboard use, focus retention after dynamic redraw, semantic labels, visual and textual status, contrast, zoom and reduced-motion settings should be checked separately. See [Accessibility](ACCESSIBILITY.md). A browser automation pass is not a WCAG conformance certificate. Current baseline test coverage is not a new observed pass.

For any release record actual test commands/check names, date, exact source revision, package version/digest, result, untested platform, and known limitations. Offline archive verification, source browser verification, installed browser verification, hosted Pages, online vulnerability scanning and actual registry visibility are separate evidence levels. Do not infer one from another.
