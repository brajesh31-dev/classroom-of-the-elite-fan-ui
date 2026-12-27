# Stationery Order

![Original fan-inspired decorative folio illustration](assets/stationery-order.webp)

Set sample order quantities for three stationery items and compute an invented points subtotal.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Reads three native quantity fields as numbers with fixed fictional point weights8,2,3 for notebook, pencil, card. All must be whole 0–20; computes per-row products and dot-product total. Default quantities2,3,4 produce 34 fictional points. This is original arithmetic model only: no purchase, currency, actual inventory, payment or financial advice.

## Worked interaction

Change notebook quantity to3 for42 fictional points, then set pencil to0 for36. Enter card quantity21 to see Choose quantities 0–20; restore4 to recover valid total.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](stationery-order.js), [stylesheet](stationery-order.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-stationery-order@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-stationery-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
