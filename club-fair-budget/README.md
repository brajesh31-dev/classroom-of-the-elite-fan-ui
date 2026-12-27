# Club Fair Budget

![Existing authorized source illustration](assets/club-fair-budget.webp)

Distribute 120 fictional shared points across four illustrated club project cards. Respect project caps, make changes transparent and undo allocations.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Four fixed project allocations start at zero, with individual caps 40/50/40/50 and shared cap 120 fictional points. A successful adjustment snapshots allocations and appends a receipt; rejected changes leave history intact. Undo pops both snapshot and receipt. Reset empties all state.

Removing below zero, exceeding a project cap or shared total is rejected. Reset redraws but does not clear prior status text. This is invented project arithmetic, not student scores, money, payments or endorsements.

Source portrait CSS uses four positions in an existing WebP sprite; funded cards change border and background. Fixed named characters and portrait coupling prohibit this new code-only candidate.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](club-fair-budget.js) operates on the document and [stylesheet](club-fair-budget.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#amount` | `HTMLSelectElement` | change: selects step 10/20/30 for future clicks |
| `#clubs` | `HTMLDivElement` | generated named allocation buttons |
| `#undo` | `HTMLButtonElement` | click: restore previous successful allocation |
| `#reset` | `HTMLButtonElement` | click: clear all local state |

| Selector | Derived output |
|---|---|
| `#clubs` | four project cards and progress |
| `#receipts` | append-only successful-change history until undo/reset |
| `#summary` | allocated and left |
| `#status` | success/rejection/undo |

## Distribution and rights

Held source-only: named franchise records and fixed CSS portrait WebP coupling. No new registry package or npm submission claimed.

No new registry install command; use the authorized illustrated checkout.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
