# Club Emblem

![Existing authorized source illustration](assets/club-emblem.webp)

Design an abstract fictional club badge by choosing geometry, accent and initials; no official logos.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Select Circle, Diamond or Square, a native color and up to three initial characters. Redraw replaces the SVG shape and a centered text node; text is uppercased and inserted through textContent.

Blank initials are permitted; Unicode uppercase may grow beyond three code units, so maxlength is not a rendered-width guarantee. No official emblem validation or export.

Fixed 220 × 200 SVG; centered cream Georgia text, geometric fill from the color input.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](club-emblem.js) operates on the document and [stylesheet](club-emblem.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#shape` | `HTMLSelectElement` | input: Circle/Diamond/Square |
| `#color` | `HTMLInputElement` | input: native RGB color |
| `#initials` | `HTMLInputElement` | input: maxlength 3, LC |

| Selector | Derived output |
|---|---|
| `#badge` | shape element + SVG text |
| `#summary` | uppercase shape and initials |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-club-emblem@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
