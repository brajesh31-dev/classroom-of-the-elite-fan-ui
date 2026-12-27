# Brass Grid

![Existing authorized source illustration](assets/brass-grid.webp)

Create a decorative line design by adjusting horizontal and vertical grid density.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Each range provides an integer grid density; draw replaces the SVG with a 240 × 180 backing rectangle plus columns+1 vertical and rows+1 horizontal lines. The summary is the product, not the number of SVG lines.

Both endpoints are inclusive. The native range prevents zero; injected unmatched values are outside the contract. No export or stored design.

SVG brass vertical strokes #a48751 and maroon horizontal strokes #812d48; fixed viewBox scales with available width.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](brass-grid.js) operates on the document and [stylesheet](brass-grid.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#cols` | `HTMLInputElement` | input: columns 2–8, default 4 |
| `#rows` | `HTMLInputElement` | input: rows 2–8, default 3 |

| Selector | Derived output |
|---|---|
| `#grid` | SVG rectangle and grid lines |
| `#summary` | product in CELLS |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-brass-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
