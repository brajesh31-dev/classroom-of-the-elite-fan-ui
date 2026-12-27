# Index Dividers

![Existing authorized source illustration](assets/index-dividers.webp)

Arrange fictional index divider names in a custom ordered list using accessible up/down buttons.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Initial names Art, Books, Music, Language. Up/Down swaps neighboring items, boundary buttons disabled. Reset restores initial order; summary joins with slash.

Moving to an edge disables the corresponding direction; focus restoration attempts that same button, which may be disabled. No drag, new entries, undo history or export.

Ordered rows show names plus paired direction controls; display and order derive from the same array.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](index-dividers.js) operates on the document and [stylesheet](index-dividers.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#dividers` | `HTMLDivElement` | generated Up/Down buttons |
| `#reset` | `HTMLButtonElement` | click: restore initial order |

| Selector | Derived output |
|---|---|
| `#dividers` | ordered rows and disabled boundary controls |
| `#summary` | slash-separated order |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-index-dividers@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
