# Expense Slips

![Existing authorized source illustration](assets/expense-slips.webp)

Enter fictional expense line items and calculate their total, with removal.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Add reads trimmed item and numeric value; only nonempty item and integer points 1–200 append a record. Redraw totals all records, and Remove splices selected index.

Blank, fractional, negative or above-200 points silently append nothing; duplicates allowed, inputs retained. Fictional points only, not money, receipts or budget authorization.

Rows use literal item and numeric points; total strip is derived from records.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](expense-slips.js) operates on the document and [stylesheet](expense-slips.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#item` | `HTMLInputElement` | click Add reads trimmed name maxlength 40 |
| `#points` | `HTMLInputElement` | click Add reads integer 1–200 |
| `#add` | `HTMLButtonElement` | click: append valid record |
| `#slips` | `HTMLDivElement` | generated Remove buttons |

| Selector | Derived output |
|---|---|
| `#slips` | ordered rows |
| `#summary` | sum of fictional points |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-expense-slips@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
