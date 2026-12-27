# Maroon Swatches

![Existing authorized source illustration](assets/maroon-swatches.webp)

Compare two decorative ink swatches and adjust their relative split proportion.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Two native color values and one 0–100 split drive a hard-stop linear-gradient with left share from zero to split and right from split to 100. Ratio reports complementary percentages; summary uppercases both hex strings.

At either endpoint one color occupies the whole sample. Equal colors make the division invisible though ratio remains exact. Not a blending, contrast certification or physical ink system.

CSS gradient is hard-edged, not interpolation; no source artwork inside the swatch.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](maroon-swatches.js) operates on the document and [stylesheet](maroon-swatches.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#left` | `HTMLInputElement` | input: native color #812d48 |
| `#right` | `HTMLInputElement` | input: native color #f6edda |
| `#split` | `HTMLInputElement` | input: 0–100 default 50 |

| Selector | Derived output |
|---|---|
| `#swatch` | inline CSS hard-stop gradient |
| `#ratio` | complementary shares |
| `#summary` | uppercase color hex values |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-maroon-swatches@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
