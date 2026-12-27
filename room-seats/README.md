# Room Seats

![Original fan-inspired decorative folio illustration](assets/room-seats.webp)

Mark fictional shared study-room seats as open or occupied without recording names.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Array length is selected rows ×4. A seat click negates the indexed boolean and redraws all cards; summary is total minus truthy occupied values. Increasing rows appends unset/open entries; decreasing truncates tail values permanently, not saved separately. Reset empties model then reapplies current row count. No occupant identity, real seating or booking.

## Worked interaction

Toggle Seat1 occupied from default eight seats, giving seven open. Select three rows, twelve seats and eleven open; toggle Seat12, then shrink to two rows and reopen three. The removed seat is open again. Reset opens all current seats.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](room-seats.js), [stylesheet](room-seats.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-room-seats@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-room-seats@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
