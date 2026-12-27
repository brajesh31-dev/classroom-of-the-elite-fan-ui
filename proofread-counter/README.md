# Proofread Counter

![Original fan-inspired decorative folio illustration](assets/proofread-counter.webp)

Calculate live sample text words, characters and lines, with reset.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Input string is copied verbatim to #preview using textContent. Word count is trimmed whitespace-delimited tokens; character count uses Array.from(s).length (Unicode code points, not graphemes or bytes). Line count is 0 for empty, otherwise split on newline. Runtime reconstructs exactly three cards in Words, Characters, Lines order. No semantic proofreading, grading, persistence or external processing.

## Worked interaction

Replace text with two lines: "Paper desk" then "Brass grid". Four tokens, 21 code points including newline, two lines. Clear for all zero; Reset text restores A quiet classroom. and three tokens.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](proofread-counter.js), [stylesheet](proofread-counter.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-proofread-counter@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-proofread-counter@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
