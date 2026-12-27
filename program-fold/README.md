# Program Fold

![Original fan-inspired decorative folio illustration](assets/program-fold.webp)

Preview decorative folding guides for a sample club-program print, comparing two or three panels.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Two native selects set number of abstract equal panels 2–4 and rectangle fill. Renderer replaces SVG children with a fixed rect 220×140 at (10,20) then n−1 vertical dashed lines from y20 to160 at x=10+220*i/n. Summary counts panels and guides. This schematic is decorative coordinates only; no real manufacturing or fold sequence.

## Worked interaction

Select three panels, read 3 PANELS · 2 GUIDES, then four for three guides. Choose Rose; the rect fill changes while guide count stays three. Reload for initial cream and two panels.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](program-fold.js), [stylesheet](program-fold.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-program-fold@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-program-fold@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
