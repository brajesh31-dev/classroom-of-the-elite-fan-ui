# Lecture Markers

![Existing authorized source illustration](assets/lecture-markers.webp)

Tag sample lecture notes by topic and toggle completed markers.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Add trims note, stores topic and done=false. View filters All or topic; generated Complete/Reopen buttons toggle that record. Summary completed/visible counts is relative to current filter.

Duplicate titles allowed, blank text silently ignored. No delete, calendar, assessment or storage. Adding while another topic is filtered may yield no visible row.

Cards show note and topic; completion is via button text not color alone.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](lecture-markers.js) operates on the document and [stylesheet](lecture-markers.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#note` | `HTMLInputElement` | click Add reads trimmed text maxlength 60 |
| `#topic` | `HTMLSelectElement` | click Add reads Art/Literature/Math |
| `#add` | `HTMLButtonElement` | click: append incomplete note |
| `#view` | `HTMLSelectElement` | change: All or selected topic |
| `#notes` | `HTMLDivElement` | generated Complete/Reopen buttons |

| Selector | Derived output |
|---|---|
| `#notes` | filtered cards |
| `#summary` | done/visible COMPLETE |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-lecture-markers@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
