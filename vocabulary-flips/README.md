# Vocabulary Flips

![Original fan-inspired decorative folio illustration](assets/vocabulary-flips.webp)

Review fictional stationery vocabulary, flip a card to reveal a definition and mark learned terms.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed original term-definition pairs (Folio, Imprint, Margin, Index), current index0–3, flip boolean and learned-index Set. Flip toggles side and updates aria-pressed. Next cycles modulo4 and resets to term side, independently of learned flags. Mark learned adds current index idempotently. Reset clears Set, resets index and side. No grading, external educational or tracking service.

## Worked interaction

Flip initial Folio to reveal its definition. Mark learned twice: summary remains1/4 LEARNED. Next shows Imprint on term side, then mark learned gives2/4. Reset returns Folio and zero learned.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](vocabulary-flips.js), [stylesheet](vocabulary-flips.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-vocabulary-flips@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-vocabulary-flips@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
