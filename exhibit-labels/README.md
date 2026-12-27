# Exhibit Labels

![Existing authorized source illustration](assets/exhibit-labels.webp)

Create local fictional exhibit labels with category and text, then export the list as JSON.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Add trims title and stores {n,c} from title and category in insertion order. Remove splices the selected index. Download serializes entire current array as exhibit-labels.json via local Blob and temporary object URL.

Duplicates allowed; blank title adds nothing. Export is a readable JSON array, including [] when empty, not artwork or a remote upload. Input remains as entered.

Card category small text above editable title rendered as literal heading; no generated external images.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](exhibit-labels.js) operates on the document and [stylesheet](exhibit-labels.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#title` | `HTMLInputElement` | click Add reads trimmed text, maxlength 40 |
| `#category` | `HTMLSelectElement` | click Add reads Art/Books/Music |
| `#add` | `HTMLButtonElement` | click: create label |
| `#export` | `HTMLButtonElement` | click: download current local JSON |
| `#labels` | `HTMLDivElement` | generated Remove buttons |

| Selector | Derived output |
|---|---|
| `#labels` | cards in insertion order |
| `#summary` | LABELS count |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-exhibit-labels@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
