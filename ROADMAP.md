# Roadmap and acceptance gates

This roadmap keeps the full product group visible while sequencing by evidence integrity and operational dependencies. Phase labels are commitments to verify, not promises that unavailable infrastructure already exists.

## Phase 0: foundation

- Verify IdeaBrowser brief and official Apple Duo facts; pin citations and date.
- Write evidence taxonomy, versioned profile/rule model, security assumptions and acceptance examples.
- Private GitHub repository and Vercel Vite project/link are already created; add CI and show a commit-backed preview.
- Establish sample content clearly labeled as synthetic.
- Gate: no UI language claims Safari, native Duo, simulator or hardware testing without that evidence. CI builds and checks the published commit.

## Phase 1: local-first vertical slice

- Build project/dashboard, profile selector, separate capture/review states, run setup, artifact import, coverage matrix, finding editor, report/proposal preview and export/import.
- Add a focused foldable rule library and Duo scenario checklist.
- Build polished responsive UI with accessible states.
- Add provenance display and explicit missing-evidence prompts. Add annotation/redaction after the initial workflow if not yet implemented.
- Gate: operator manually dispatches the GitHub Actions Chromium runner against an HTTPS `.vercel.app` origin (up to six paths), downloads its private 14-day artifact, imports a manifest v1 with Chromium/Ubuntu environment, target paths, capture state/viewport, screenshot hashes, findings and axe summary, and reviews findings; report has useful fixes and exact caveats; export restores on a fresh browser. No frontend GitHub token or hidden server dependency. Manual export is the delivery mechanism.

## Phase 2: automated remote web capture

- Automate and harden the Phase 1 manual runner with an isolated worker and queue, URL safety, browser version pinning, capture metadata, attestations and immutable artifact store.
- Cover representative widths/orientations, dynamic type approximations and key web journeys that automation can reach.
- Add retry/failure reports, visual comparison and candidate rule checks.
- Gate: reproducible web-rendered screenshot with verified engine/viewport and artifact hash; blocked URLs show blocked status; report claims only web rendering. A checksum is integrity, while provenance requires an attested capture chain.

## Phase 3: cloud and native simulator

- Add sign-in, organizations, roles, tenant storage, audit logs, review/share workflow, retention/deletion and backups.
- Evaluate and deploy macOS Xcode 27.1+ Duo simulator worker; ingest signed native builds only with owner authorization.
- Add grounded AI candidate finding and proposal assistance, with human acceptance and quality benchmark.
- Add CRM, outreach integration and billing behind consent and operational gates.
- Gate: cross-tenant tests pass; a real simulator trace justifies its label; outreach requires explicit approval; customer data has deletion and recovery.

## Phase 4: product group expansion

- Package device profiles/rules as reusable agent skill kit for subsequent devices.
- Offer white-label portal, public intake, implementation handoff, issue tracker sync and API/webhooks.
- Add hardware lab evidence, broader native journey automation and longitudinal regressions.
- Launch opt-in editorial newsletter featuring rights-cleared designs.
- Gate: new profile passes validation suite; hardware claims have actual custody record; publication has owner consent and editorial review.

## Cross-phase release checklist

For every feature: owner and user story; data and evidence contract; privacy/abuse analysis; accessible UI; failure and empty states; automated checks where meaningful; Claude review of implementation; commit SHA; deployment verification; public-facing limitation text; rollback path. A phase is done only when its gate can be demonstrated with artifacts, not because its UI contains a button.

## Delivery order within Phase 1

1. Visual and navigation shell with honest sample project.
2. Versioned type/schema and local persistence.
3. Project/run setup with route, separate capture/review status and coverage.
4. Manual GitHub Actions browser audit, artifact import and provenance viewer.
5. Finding editor, rules and review.
6. Report/proposal compilation and manually sent export.
7. Backup/restore and deletion.
8. Responsive, accessibility and failure-state polish.
9. CI, preview validation and production deploy.

Independent UI, data model and report work may proceed in parallel after the shared evidence contract is fixed. Integration and claim review remain sequential.
