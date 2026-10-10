# Browser evidence runner

Dispatch **Browser evidence audit** against an HTTPS Vercel deployment origin. The optional paths field is a JSON array of up to six absolute paths. The job refuses credentials, nonstandard ports, query strings on the origin, off-origin requests, and redirects away from that origin. It runs on GitHub-hosted Ubuntu with a 20-minute job limit and keeps the private artifact for 14 days.

The artifact contains `evidence/manifest.json` and PNG files under `evidence/screenshots/`. Import `manifest.json` into the studio. Each capture names its screenshot by relative path and records a SHA-256 digest. The evidence class is always `chromium-emulation`. The three widths represent cover-like, intermediate, and open-like layouts in desktop Chromium; they do not validate a hinge, fold posture API, Android device, iOS Safari, or physical hardware.

The manifest schema is version 1: `schemaVersion`, `evidenceClass`, `target`, `environment`, `startedAt`, `finishedAt`, `captures`, `findings`, and `axe`. Captures contain `path`, `state`, `viewport`, `screenshot`, and `sha256`. Findings contain `path`, `state`, `rule`, `severity`, and `details`. Axe entries contain the path, state, and summarized violations. The job fails for navigation, runner, or policy errors after writing the manifest; accessibility and layout findings remain evidence for review.
