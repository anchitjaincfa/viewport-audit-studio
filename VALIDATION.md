# Release validation — 2026-10-10

## Build and deployment

- Private GitHub repository on `main`.
- Vercel production alias: https://viewport-audit-studio.vercel.app
- Main CI ran TypeScript build, Vite build, app tests and runner syntax check: https://github.com/anchitjaincfa/viewport-audit-studio/actions/runs/38032772501
- Later changes require the same CI gate; consult the newest main run before release claims.

## Browser runner evidence

- Invalid-host test: https://github.com/anchitjaincfa/viewport-audit-studio/actions/runs/38031879739 — expected failure; uploaded a `blocked` manifest explaining the Vercel-host restriction.
- Successful public sample run: https://github.com/anchitjaincfa/viewport-audit-studio/actions/runs/38032787726 — `complete` Chromium viewport emulation on `https://nextjs-12-starter.vercel.app/`. Its artifact contains 5 PNG captures, 21 candidate findings, 3 axe summaries and a manifest. All 5 PNG SHA-256 hashes were checked against the manifest after download. Findings are candidates for human review, not verified product defects.
- The private Actions artifact retention is 14 days. Re-run the workflow after expiry.

## Evidence boundaries

The runner uses desktop Chromium on GitHub-hosted Ubuntu. The viewport widths and resize check do not establish iOS Safari, native app, simulator, hinge, or hardware behavior. Imported hashes verify file integrity relative to the operator-supplied manifest, not capture provenance. Client-facing reports remain drafts until a human reviews the evidence and approves each finding.
