# Room Seats: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/room-seats/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="room-seats/index.html" title="Room Seats interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Verified original code-only edition

Reserved name `@brajesh31-dev/classroomelite-room-seats`, source manifest v0.1.0. The illustrated manifest includes assets and is not proof of publication. The verified v0.1.0 original JS/CSS edition omits artwork, neutral SVG, HTML, examples and generated docs/type files unless independently approved. New `types/component.d.ts` here is a source-only selector contract, not runtime or automatically packaged API. Supply independently authorized host markup and decoration. The verified package exports script `.` or `./script.js`, CSS `./style.css` as verified in the actual artifact; no class or auto-mount export.

Only after that exact eligible artifact is visibly published and access is available:

```sh
npm install @brajesh31-dev/classroomelite-room-seats@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Verified GitHub Packages installation command for authenticated consumers. Public npm submission deferred. Preserve the existing original source and its rights notice.

## Host-specific constraints

The rows select listens change. Shrinking discards tail occupancy by setting array.length; growing cannot restore. No reserved state or capacity validation external to native select. Occupied choices remain enabled to toggle open. No personal records.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
