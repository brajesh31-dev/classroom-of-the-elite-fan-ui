# Installation and consumer integration

## Source gallery

Clone or check out the authorized repository at the commit you intend to inspect. From its root:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080 for the directory, or localhost:8080/expense-slips/ for an individual source page. Source pages include relative stylesheet, script and illustration paths; keep each folder intact for testing and do not expose the server publicly. The source web runtime has no package dependency; local browser automation uses Playwright as development tooling.

## Verified GitHub code-only archives

Use the exact individually verified GitHub release archive and compare its checksum before installation. Install in an empty disposable consumer with scripts disabled and offline mode; the path is illustrative and must refer to a real verified artifact:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Do not run a registry installation just because a source manifest has a version/name. Public npm staging is deferred. A verified individual GitHub identity is @brajesh31-dev/classroomelite-expense-slips@0.1.0 or equivalent manifest name for its chapter, and the verified umbrella identity is @brajesh31-dev/classroom-of-the-elite-fan-ui@0.1.0. Personal scope variants are separate offline candidates under @brajesh31. The 24 individual generic controls and umbrella passed distinct scope archive gates; not every source chapter is eligible.

An individual archive's verified layout contains expense-slips.js and expense-slips.css under its installed package directory; the umbrella layout uses the expense-slips/ subdirectory. Check actual verified manifest exports before configuring a bundler. These scripts are browser IIFEs with required DOM IDs, not imported functions. Load the stylesheet and deferred script from installed assets, after providing appropriate markup. No full demo HTML, images or framework adapter is part of the verified payload.

For example, an isolated Expense Slips host needs a text input #item, numeric input #points, add button #add, render container #slips and summary #summary (consult source for labels, surrounding status and styles). Supply your own semantic labels and valid limits. The script starts immediately after loading and uses document-global ID selectors. Do not initialize before markup exists or place other controls with colliding IDs in the same document.

Use the [original source page](../expense-slips/index.html) as authorized local reference for the DOM structure, not a redistributed package file. For integration tests, require HTTP responses from exact installed JS/CSS paths and compare bytes; source runtime fallback invalidates that test. See [Architecture](ARCHITECTURE.md), [Package boundary](PACKAGES.md) and [Testing](TESTING.md).

## GitHub Packages umbrella

With appropriate registry authentication:

    npm install @brajesh31-dev/classroom-of-the-elite-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

See the [verified inventory](STAGING-INVENTORY.md) and the individual component guides for precise commands.
