# Catalog Index

![Existing authorized source illustration](assets/catalog-index.webp)

Search sample books by title or author and sort by catalog code.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Filters four fixed title/author/code tuples by case-insensitive substring of their joined fields, then sorts by title or code using localeCompare. Each match becomes one card.

Search is not trimmed; whitespace can match literal spaces or yield zero. Code search works even though introductory text mentions title/author. No records can be created or edited.

Cards preserve each title · author · code as one line of literal text; source art is separate.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](catalog-index.js) operates on the document and [stylesheet](catalog-index.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#query` | `HTMLInputElement` | input: untrimmed search text |
| `#sort` | `HTMLSelectElement` | input: Title or Code |

| Selector | Derived output |
|---|---|
| `#catalog` | ordered matching cards |
| `#summary` | BOOKS count |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-catalog-index@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
