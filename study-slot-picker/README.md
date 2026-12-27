# Study Slot Picker

![Original fan-inspired decorative folio illustration](assets/study-slot-picker.webp)

Select optional fictional study slots, detect overlaps with existing sample session and summarize valid selections.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed local half-hour sample slots at minutes 900–930,920–950,960–990,990–1020. Fixed conflict window is930–960. Strict interval overlap (start<other end and end>other start) excludes touching endpoints; the second slot overlaps fixed window and is disabled, while first, third and fourth are compatible. Private Set tracks selected indices; selected choices can always deselect. Clear removes all. No actual schedule, attendance or booking.

## Worked interaction

Initially second choice is disabled. Toggle first; summary 1 SELECTED. Select fourth then third: both touch at 16:30 and are allowed together. Summary 3 SELECTED. Clear returns 0 and still disables the second choice.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](study-slot-picker.js), [stylesheet](study-slot-picker.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-study-slot-picker@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-study-slot-picker@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
