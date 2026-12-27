# Contributing

Thank you for keeping the academic folio useful, understandable and original. This repository maintains native DOM controls with intentional paper-and-ink design; the priority is a control that works, not a count of files or decorative cards.

## Reproduce before changing

1. Identify the exact chapter folder, source commit, browser, viewport and input. Use a local server and fictional test values.
2. Read the existing HTML IDs, JS event listeners and CSS state selectors. A component is a document-level IIFE; there is no exported factory, event bus or custom-element API. Keep existing IDs or update all coordinated consumers and tests.
3. Explain the desired model result. For arithmetic, define valid ranges, integer behavior, equality, boundary and invalid outcomes. For dynamic lists, verify identity/removal and empty state. For geometry, verify actual SVG nodes or CSS properties.
4. Make a narrowly scoped change with corresponding tests and documentation. Do not introduce new dependencies, external calls, sounds or artwork merely to demonstrate a change.
5. Run the appropriate source tests and report unrun checks honestly. Include narrow viewport, keyboard, focus and reduced-motion checks. Keep unrelated fixes separate.

## Original work and contributions

Do not contribute copied anime imagery, official logos, recognizable audio, private student records, or third-party code without compatible rights. Existing illustrations remain source-gallery material. The MIT license covers original software only. Proposed package changes must preserve the strict code-only allowlist and avoid named franchise data. Club Fair Budget remains source-only pending a separate clearance review. See [Notice](NOTICE.md).

Use the existing issue forms for reproducible bugs, accessibility and package reports. Security concerns are privately reported per [Security](SECURITY.md). Describe the actual behavior and source path; avoid duplicate issues, empty PRs, and inflated activity.

Before submitting a change, check [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md), [Package boundary](docs/PACKAGES.md) and [Release](docs/RELEASE.md). Record commands, exact results, unverified items and any public-facing consequences. Do not claim a registry release or npm stage before independent verification. Maintainer routing, branch protection and approval requirements must be respected; avoid attempting to bypass them.
