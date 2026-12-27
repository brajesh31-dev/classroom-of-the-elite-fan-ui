# Equal Share

![Existing authorized source illustration](assets/equal-share.webp)

Divide invented club points equally among project groups and show whole-point remainder.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Whole fictional points are distributed as floor(points/groups) for each project and remainder points%groups. The card list has one entry per group.

Zero points is valid, and 2–8 groups avoid division by zero within native range. No group assignment or real allocation is made.

Repeated paper cards communicate quotient; large remainder line and strip summary do not depend on colors.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](equal-share.js) operates on the document and [stylesheet](equal-share.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#points` | `HTMLInputElement` | input: 0–120, default 47 |
| `#groups` | `HTMLInputElement` | input: 2–8, default 4 |

| Selector | Derived output |
|---|---|
| `#shares` | project cards |
| `#remain` | unallocated remainder |
| `#summary` | whole quotient |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-equal-share@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
