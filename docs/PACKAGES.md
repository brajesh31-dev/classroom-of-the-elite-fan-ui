# Package inventory and payload boundary

## Two distinct source and distribution paths

The current illustrated source manifests list pages, styles, scripts, local assets and descriptions. The source package verification script historically packs and installs those full illustrated fixtures. They are not public-registry payloads. All 26 source manifests are marked private to guard against accidental publication; the separate strict candidate builder must not simply pack those source folders. Source names and versions alone are not proof of a published artifact.

The proposed v0.1.0 distribution includes 24 generic original script/stylesheet controls plus one umbrella. Club Fair Budget is entirely held source-only because source CSS references a portrait atlas and the JS contains specific franchise names. Source art and gallery remain untouched.

| Format | Proposed count | Runtime path convention |
|---|---:|---|
| Individual GitHub organization package | 24 | slug.js, slug.css |
| Umbrella GitHub organization package | 1 | slug/slug.js, slug/slug.css |
| Personal npm scope offline candidates | 25 | equivalent separate manifests |
| Organization npm scope offline candidates | 25 | equivalent separate manifests |

The three scope/destination variants produced 75 verified candidate archives, 288 original JS/CSS byte matches and 507 resolved exports in independent offline installs; deterministic replay matched 153 archive, evidence and checksum files. Public npm staging remains deferred; no publication, package visibility or release availability is claimed by this document.

## Allowlist

Include audited exact JS/CSS bytes from the eligible source paths, original-code-focused documentation, applicable license and approved package metadata. Any type-only declarations require separate source-derived review, and must not imply an exported runtime API. Inspect all names, metadata, docs and code for embedded protected payloads. Exclude HTML files, complete example pages, source-gallery imagery, neutral replacement artwork, font/audio/video assets, copied franchise data, network dependencies and bundled tools. Exclude the held component entirely, not just its image. Preserve original MIT attribution, and do not imply transfer of artwork rights.

The current source script/style layout is document-level, so consumer supplies markup, labels and own cleared artwork. A strict archive is a code product, not a complete illustrated demo. The gallery route continues to serve the original source separately.

## Candidate inventory

- club-fair-budget: source-only hold
- expense-slips: @brajesh31-dev/classroomelite-expense-slips@0.1.0 (candidate)
- equal-share: @brajesh31-dev/classroomelite-equal-share@0.1.0 (candidate)
- stationery-order: @brajesh31-dev/classroomelite-stationery-order@0.1.0 (candidate)
- estimate-compare: @brajesh31-dev/classroomelite-estimate-compare@0.1.0 (candidate)
- print-quantity: @brajesh31-dev/classroomelite-print-quantity@0.1.0 (candidate)
- ticket-reconcile: @brajesh31-dev/classroomelite-ticket-reconcile@0.1.0 (candidate)
- catalog-index: @brajesh31-dev/classroomelite-catalog-index@0.1.0 (candidate)
- lecture-markers: @brajesh31-dev/classroomelite-lecture-markers@0.1.0 (candidate)
- study-slot-picker: @brajesh31-dev/classroomelite-study-slot-picker@0.1.0 (candidate)
- proofread-counter: @brajesh31-dev/classroomelite-proofread-counter@0.1.0 (candidate)
- vocabulary-flips: @brajesh31-dev/classroomelite-vocabulary-flips@0.1.0 (candidate)
- room-seats: @brajesh31-dev/classroomelite-room-seats@0.1.0 (candidate)
- brochure-columns: @brajesh31-dev/classroomelite-brochure-columns@0.1.0 (candidate)
- exhibit-labels: @brajesh31-dev/classroomelite-exhibit-labels@0.1.0 (candidate)
- index-dividers: @brajesh31-dev/classroomelite-index-dividers@0.1.0 (candidate)
- timetable-overlap: @brajesh31-dev/classroomelite-timetable-overlap@0.1.0 (candidate)
- event-reminder-notes: @brajesh31-dev/classroomelite-event-reminder-notes@0.1.0 (candidate)
- supply-kits: @brajesh31-dev/classroomelite-supply-kits@0.1.0 (candidate)
- brass-grid: @brajesh31-dev/classroomelite-brass-grid@0.1.0 (candidate)
- maroon-swatches: @brajesh31-dev/classroomelite-maroon-swatches@0.1.0 (candidate)
- paper-pairs: @brajesh31-dev/classroomelite-paper-pairs@0.1.0 (candidate)
- club-emblem: @brajesh31-dev/classroomelite-club-emblem@0.1.0 (candidate)
- poster-scale: @brajesh31-dev/classroomelite-poster-scale@0.1.0 (candidate)
- program-fold: @brajesh31-dev/classroomelite-program-fold@0.1.0 (candidate)

Umbrella candidate: @brajesh31-dev/classroom-of-the-elite-fan-ui@0.1.0. Personal variants preserve the audited unscoped package identity with the separate approved personal scope. Registry destination and archive identity must match before any release.

## Verification

Build into a fresh scratch output, inspect tar entries against an explicit allowlist, validate package name/version, export resolution, no dependencies/scripts/media, and compare runtime byte hashes against the exact source commit. Install in a clean offline consumer, no install scripts. Verify both individual and umbrella runtime requests in browser native action tests; use source markup and authorized assets only as test fixtures. Do not claim browser provenance from static archive hashes alone.

Record exact archive digest, manifest/export names, tested paths, source revision, package form, offline status, hosted results and any hold. See [Release](RELEASE.md). Never use historical illustrated-source archive tests as strict candidate gate evidence.
