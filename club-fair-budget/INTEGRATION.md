# Integrating Club Fair Budget

Held source-only: named franchise records and fixed CSS portrait WebP coupling. No new registry package or npm submission claimed.

No new registry install command; use the authorized illustrated checkout.

### Source markup compatibility

The existing [HTML](index.html) supplies the named controls, output containers, and deferred script. Reuse in a dedicated document or iframe with authorized markup and no conflicting IDs. Load [CSS](club-fair-budget.css) and then the [classic script](club-fair-budget.js) after markup exists. Do not include multiple copies in one document: querySelector and querySelectorAll are document-wide.

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#amount` | `HTMLSelectElement` | change: selects step 10/20/30 for future clicks |
| `#clubs` | `HTMLDivElement` | generated named allocation buttons |
| `#undo` | `HTMLButtonElement` | click: restore previous successful allocation |
| `#reset` | `HTMLButtonElement` | click: clear all local state |

Four fixed project allocations start at zero, with individual caps 40/50/40/50 and shared cap 120 fictional points. A successful adjustment snapshots allocations and appends a receipt; rejected changes leave history intact. Undo pops both snapshot and receipt. Reset empties all state.

Do not import a runtime class or invent component events. Type declarations here describe source DOM only and are not proof of shipped package exports. If a host needs state or persistence, own that logic explicitly and avoid collecting real student records. Existing art belongs solely to the authorized source gallery, not a code-only artifact.

[README](README.md) · [API](API.md) · [Data contract](DATA-CONTRACT.md)
