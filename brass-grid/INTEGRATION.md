# Integrating Brass Grid

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-brass-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

### Source markup compatibility

The existing [HTML](index.html) supplies the named controls, output containers, and deferred script. Reuse in a dedicated document or iframe with authorized markup and no conflicting IDs. Load [CSS](brass-grid.css) and then the [classic script](brass-grid.js) after markup exists. Do not include multiple copies in one document: querySelector and querySelectorAll are document-wide.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#cols` | `HTMLInputElement` | input: columns 2–8, default 4 |
| `#rows` | `HTMLInputElement` | input: rows 2–8, default 3 |

Each range provides an integer grid density; draw replaces the SVG with a 240 × 180 backing rectangle plus columns+1 vertical and rows+1 horizontal lines. The summary is the product, not the number of SVG lines.

Do not import a runtime class or invent component events. Type declarations here describe source DOM only and are not proof of shipped package exports. If a host needs state or persistence, own that logic explicitly and avoid collecting real student records. Existing art belongs solely to the authorized source gallery, not a code-only artifact.

[README](README.md) · [API](API.md) · [Data contract](DATA-CONTRACT.md)
