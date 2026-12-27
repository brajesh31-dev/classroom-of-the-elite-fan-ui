# Brochure Columns

![Existing authorized source illustration](assets/brochure-columns.webp)

Adjust a mock club brochure column count and gutter; visualize actual CSS print layout.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Native select and range input update the mock brochure inline CSS columnCount and columnGap on every input, including initialization. Existing paragraph text is not changed.

One column still stores a gutter value even when no inter-column gap is visible. Actual CSS reflow is width-dependent; not a print pagination engine.

The paper surface preserves four sample paragraphs; CSS multi-column flow rather than a generated graphic.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](brochure-columns.js) operates on the document and [stylesheet](brochure-columns.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#cols` | `HTMLSelectElement` | input: 1/2/3 columns |
| `#gap` | `HTMLInputElement` | input: 4–30 px gutter, default 12 |

| Selector | Derived output |
|---|---|
| `#brochure` | inline columnCount and columnGap |
| `#summary` | column/gutter text |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-brochure-columns@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
