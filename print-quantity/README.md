# Print Quantity

![Original fan-inspired decorative folio illustration](assets/print-quantity.webp)

Calculate the sheets needed to print fictional programs, with single or double-sided layout.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Reads page count and copies with unary plus, requires whole pages1–40 and copies1–200. With double-sided checked, per-copy sheets = ceil(pages/2); otherwise pages. Total is per-copy times copies, so odd pages are rounded before multiplying. Default5 pages ×20 copies double-sided gives60 sheets. No printing, actual supplies or imposition service.

## Worked interaction

Change pages to7 while copies20 and duplex checked; expect80 sheets and 4 sheets per copy. Toggle Duplex off for140 sheets. Enter pages0 for Check whole numbers, then restore7 to return valid output.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](print-quantity.js), [stylesheet](print-quantity.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-print-quantity@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-print-quantity@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
