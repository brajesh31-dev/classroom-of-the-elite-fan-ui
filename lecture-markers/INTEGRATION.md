# Integrating Lecture Markers

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-lecture-markers@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

### Source markup compatibility

The existing [HTML](index.html) supplies the named controls, output containers, and deferred script. Reuse in a dedicated document or iframe with authorized markup and no conflicting IDs. Load [CSS](lecture-markers.css) and then the [classic script](lecture-markers.js) after markup exists. Do not include multiple copies in one document: querySelector and querySelectorAll are document-wide.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#note` | `HTMLInputElement` | click Add reads trimmed text maxlength 60 |
| `#topic` | `HTMLSelectElement` | click Add reads Art/Literature/Math |
| `#add` | `HTMLButtonElement` | click: append incomplete note |
| `#view` | `HTMLSelectElement` | change: All or selected topic |
| `#notes` | `HTMLDivElement` | generated Complete/Reopen buttons |

Add trims note, stores topic and done=false. View filters All or topic; generated Complete/Reopen buttons toggle that record. Summary completed/visible counts is relative to current filter.

Do not import a runtime class or invent component events. Type declarations here describe source DOM only and are not proof of shipped package exports. If a host needs state or persistence, own that logic explicitly and avoid collecting real student records. Existing art belongs solely to the authorized source gallery, not a code-only artifact.

[README](README.md) · [API](API.md) · [Data contract](DATA-CONTRACT.md)
