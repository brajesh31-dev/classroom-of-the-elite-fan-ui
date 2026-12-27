# Paper Pairs

![Original fan-inspired decorative folio illustration](assets/paper-pairs.webp)

Match four decorative pattern pairs in a small keyboard-operable memory puzzle.

[Usage](docs/usage.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

An eight-entry fixed motif deck is arranged 4×2. Private open and done arrays hold card indices. Selecting an enabled hidden card appends its index; when two match, both move into done and open empties. Otherwise the two remain visible and all eight buttons become disabled until Hide unmatched cards. Matched indices are retained until Reset. Summary is done.length / 2 over four; there is no move counter or timer.

## Worked interaction

Activate Pattern 1 then Pattern 6 for a match; summary becomes 1/4 MATCHED. Select Pattern 2 then Pattern 3 to create a mismatch. Hide unmatched cards conceals those two while retaining the first match. Reset restores eight unrevealed cards in the same order.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](paper-pairs.js), [stylesheet](paper-pairs.css) and its source illustration path. This is a fictional independent campus folio interface, not an official product or real service. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/classroomelite-paper-pairs@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release availability are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/classroomelite-paper-pairs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only; supply compatible host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
