# Security policy

## Scope

The source repository is a static demonstration of 25 independent native DOM controls and their gallery. We accept reproducible vulnerabilities in the original code, gallery preview, workflow configuration, build tooling and candidate archives. Ordinary fictional cap rejection, mock arithmetic limitations, and lack of backend features are not security vulnerabilities by themselves.

Candidate v0.1.0 is not a currently promised downloadable or supported registry version. Do not assume an unverified archive or preview is released. Security fixes should target the current main source and reviewed exact candidate digest, rather than silently rewriting historical artifacts.

## Responsible reporting

Use GitHub private vulnerability reporting on this repository if available. If unavailable, request a private channel from the maintainer without revealing exploit details, tokens, malicious archives or personal data in a public issue. Provide the affected source path, exact commit or archive digest, browser/environment, minimal synthetic reproduction, expected behavior, observed impact and scope. Explain whether a source page, consumer markup or package artifact is affected. No bounty or guaranteed response deadline is implied.

Never test against other people's accounts or services. Use localhost and test values only. Do not upload actual student data, credentials, exploit payloads containing secrets or private screenshots. If a secret has already been exposed, revoke it at its source rather than only deleting a commit.

## Security review checklist

- Keep component data rendered through textContent and safe DOM construction; do not introduce raw HTML from input. Native constraints are not server validation.
- Bound arithmetic and collection sizes; treat invalid/empty values separately from valid zero. Check stale result displays on invalid inputs.
- The gallery preview uses same-origin iframe pages. Do not load untrusted URLs or use cross-origin DOM reads. Keep registry and workflow credentials out of pages and logs.
- Exhibit Labels exports a local Blob; verify only synthetic data and expected keys. Avoid hidden network calls, persistent storage, notifications or audio.
- Keep source illustration manifests private against accidental publication. Review strict package allowlists, export paths, installed bytes and documentation separately.
- Pin and review build dependencies, use least-privilege workflow permissions, run static and browser checks, verify security alerts rather than asserting zero.
- Preserve original artist and franchise rights; Club Fair Budget is held source-only.

See [Testing](docs/TESTING.md), [Release](docs/RELEASE.md) and [Privacy](PRIVACY.md). Security evidence is recorded by exact commit, date, check name and observed result, not by badge alone.
