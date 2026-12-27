# Ticket Reconcile

![Original fan-inspired decorative folio illustration](assets/ticket-reconcile.webp)

Reconcile a sample club fair ticket inventory: issued, returned and remaining counts.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three count inputs S stock, I issued and R returned; validates whole nonnegative numbers, 1≤S≤300, I≤S, R≤I. Net issued I−R; stock left S−I+R. Default100,35,5 yields30 net and70 left. Valid output conserves total. Invalid clears count cards, summary INVALID COUNTS. Fictional arithmetic only, not actual event admissions or inventory.

## Worked interaction

Change stock to120 →90 LEFT. Set issued40 →85 LEFT. Enter returned41 to invalidate and clear cards. Restore returned5 →85 LEFT. No actual receipt or ticket issuance.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](ticket-reconcile.js), [stylesheet](ticket-reconcile.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-ticket-reconcile@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-ticket-reconcile@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
