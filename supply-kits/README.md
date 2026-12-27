# Supply Kits

![Original fan-inspired decorative folio illustration](assets/supply-kits.webp)

Calculate mock shared craft-kit supplies from group count and per-kit quantities.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three native ranges supply group/kit count n1–20, sheet count p1–10, card count c1–10. Two item rows compute n*p sheets and n*c cards; aggregate n*(p+c) items. Default5,3,2 gives15 sheets,10 cards,25 total. This is a mock arithmetic model not real supply ordering or craft procedure.

## Worked interaction

Set kitsCount to10; 30 sheets and 20 cards, 50 total. Set paper5, then cards3: 50 sheets,30 cards,80 total. Reload resets range defaults.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](supply-kits.js), [stylesheet](supply-kits.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-supply-kits@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-supply-kits@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
