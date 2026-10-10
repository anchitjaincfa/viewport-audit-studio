# Viewport Audit Studio

A local-first workspace for evidence-backed foldable interface audits.

**Try the studio:** https://viewport-audit-studio.vercel.app

## What works now

Create a project, use the guided audit checklist, add operator-supplied screenshots, record findings, approve evidence-backed findings for a draft report, generate a proposal, and export or restore a JSON backup. A fictional sample project demonstrates the flow. Workspace records and images stay in this browser unless exported. The repository is private.

The GitHub Actions **Browser evidence audit** workflow captures desktop Chromium at three recorded viewport sizes and during in-page resize transitions. It accepts an HTTPS `.vercel.app` origin and up to six paths. Dispatch it manually, download its 14-day artifact, and import `manifest.json` in the studio. See [audit/README.md](audit/README.md) for details.

## Evidence limits

A browser viewport capture does not establish native iPhone Duo, hinge, iOS Safari, simulator, or physical device behavior. Uploaded native screenshots remain operator supplied. Importing a manifest records metadata but does not automatically attach screenshots or independently verify their hashes. Findings require a human approval before inclusion in the report. Reports are drafts for manual review and delivery.

The current release has no account, cloud sync, automatic outreach, native simulator worker, or hardware test. Browser storage can be cleared by the user or browser; export a backup. The broader plan and delivery gates are in [PLAN.md](PLAN.md) and [ROADMAP.md](ROADMAP.md).

## Run an audit

1. Create a project in the studio with the exact `.vercel.app` origin you intend to audit.
2. In GitHub Actions, run **Browser evidence audit** with `site_url` set to that origin and optionally `paths_json` set to a JSON array of paths.
3. Download the workflow artifact and import its `manifest.json` into the project.
4. Review the run status, findings and limitations. Attach screenshots separately if needed, then approve only findings you can support.
5. Export the report and a JSON backup. Review the report before sending it.

CI builds and tests the studio and checks the runner's JavaScript syntax. Vercel deploys the private repo's main branch to the URL above.
