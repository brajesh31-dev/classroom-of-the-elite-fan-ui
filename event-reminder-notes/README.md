# Event Reminder Notes

![Existing authorized source illustration](assets/event-reminder-notes.webp)

Add local sample event notes with due dates, show chronological order and remove notes; no external alerts.

## Contents

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [TESTING](TESTING.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md)

## Interaction and implementation

Add trims note and requires nonempty native date. Stored {n,d} records are sorted by date string on every redraw; remove deletes the selected object, including among duplicate records.

Same date and duplicate text are allowed; inputs remain populated after add. Blank values silently add nothing. No reminder scheduling, notifications, calendar, external alerts or persistence.

Dated cards show day and literal note, sorted lexically by ISO date; no live countdown.

## Run the existing source

Open [index.html](index.html) or serve this folder from an authorized checkout. No runtime dependencies; local only. The page's classic deferred [script](event-reminder-notes.js) operates on the document and [stylesheet](event-reminder-notes.css) supplies the whole-page theme. A second copy in the same DOM is not independent: fixed IDs and document-scoped selectors require an isolated document. Reload resets state. No custom element, runtime exports, analytics, storage, network or custom event API.

## Controls

| Selector | Native node | Trigger / meaning |
|---|---|---|
| `#note` | `HTMLInputElement` | click Add reads trimmed text, maxlength 60 |
| `#date` | `HTMLInputElement` | click Add reads native ISO date |
| `#add` | `HTMLButtonElement` | click: append valid note |
| `#notes` | `HTMLDivElement` | generated Remove buttons |

| Selector | Derived output |
|---|---|
| `#notes` | sorted cards |
| `#summary` | NOTES count |

## Distribution and rights

Candidate 0.1.0 exact original JS/CSS only with metadata/license; no HTML, artwork, examples or generated neutral substitutes. Registry publication and availability remain unverified; public npm submission deferred. Compatible authorized markup is required.

If the candidate is actually published and your GitHub Packages authentication/visibility permits access, install:

```sh
npm install @brajesh31-dev/classroomelite-event-reminder-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a planned coordinate, not proof of availability.

Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional local campus folio only. See [LICENSE](LICENSE) and [repository README](../README.md).
