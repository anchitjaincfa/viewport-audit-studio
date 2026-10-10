# Viewport Audit Studio: product plan

## Source and thesis

The October 9, 2026 IdeaBrowser email proposes "iPhone Duo-proof apps": offer a free foldable audit, have an agent capture broken screens, send each app owner an evidence report, and finish with a design proposal. It also suggests an agency lead magnet, a reusable agent skill kit for new devices, and an optional newsletter of exemplary designs. The Studio turns that idea into a repeatable, truthful workflow: observe a foldable layout, classify what the evidence can prove, explain the defect, and give an implementable proposal. Its primary subject is foldable readiness, not generic accessibility auditing.

Apple has announced iPhone Duo with October 23 availability, Xcode 27.1 Duo Simulator, and differing behavior for iOS 26 compatibility presentation and iOS 27 resizing. The product must cite current official platform rules per device profile and avoid treating a desktop browser viewport as a native Duo or hardware test. See DECISIONS.md for the evidence contract and sources.

## Users and jobs

- Founder, designer, or engineer: audit their own web or native app before Duo availability, prioritize layout defects, and export an actionable report.
- Agency consultant: run a consistent free audit, share a private evidence report, and turn verified issues into a scoped proposal and lead.
- App owner: inspect each issue, understand the observation and confidence, accept or dispute it, and request implementation.
- QA reviewer: repeat a run, inspect provenance and false positives, and approve evidence before a client report.
- Skill author: add a device profile or rule pack without changing report semantics.
- Newsletter editor (later): publish only approved, rights-cleared positive examples without exposing client data.

## Product principles

1. Every observation names its evidence class and run status. Unknown means unknown.
2. Every finding has a concrete screenshot or artifact, device/profile/OS context, reproduction steps, severity rationale, rule citation, and a proposed fix.
3. Human approval precedes any client-facing claim or outreach. Generated text is a draft.
4. A device profile is versioned separately from a run. Re-running an old audit preserves what was known then.
5. A free audit is useful on its own; the proposal clearly labels scope, assumptions, estimate, and next step.
6. Evidence is private by default. Consent controls crawling, uploads, retention, and public examples.
7. The first release works without persistent credentials: browser-local project data with explicit export/import backup. Later server capabilities have explicit gates.

## End-to-end workflow

1. Create a project: app name, owner/contact if known, target URL or native upload path, audit purpose, permission/consent note, and visibility.
2. Choose evidence route: web-rendered URL, guided native screenshots/video upload, Xcode simulator artifacts, or later hardware capture. Show capabilities and limits before running.
3. Select versioned device/profile, OS behavior, orientation, posture/region, content state, language/text size, theme, and critical journeys. Unsupported combinations are marked unavailable.
4. Capture evidence: screenshots with dimensions and timestamps, URL/build identifier, capture environment, viewport or simulator configuration, privacy review notes, and run status. Record failed, blocked, partial, and completed runs separately.
5. Review findings: pair image region with rule, reproducible steps, expected/observed behavior, impact, severity, confidence, evidence class, and suggested fix. Reviewer edits/accepts/rejects each finding.
6. Build the report: executive summary, coverage matrix, annotated evidence, prioritized findings, actionable design proposals, limitations, references, and rerun criteria. Export shareable PDF/HTML/JSON as capabilities permit.
7. Build optional agency proposal: problem-to-deliverable mapping, scope, schedule, acceptance criteria, assumptions, estimate placeholder, and call to action. The operator approves before sending.
8. Follow up: record recipient, consent, send date, status, feedback, implementation, and retest evidence. No autonomous email sending without explicit authorization.
9. Preserve a portable project backup and optionally compare runs when device or app builds change.

## Evidence classes at a glance

| Class | Evidence and truthful label | Critical limit |
| --- | --- | --- |
| WEB_RENDERED (`chromium-emulation` manifest) | GitHub Actions desktop Chromium at recorded viewport; "Chromium viewport emulation" | Does not validate hinge, fold posture API, Android, iOS Safari, native app or hardware |
| NATIVE_UPLOAD | Operator supplied native screenshot/video with claimed build, OS and device | Provenance remains operator supplied until verified |
| SIMULATOR | Actual Xcode Duo simulator trace with runtime/build and artifacts | Cannot stand in for physical hardware |
| HARDWARE | Physical device capture with custody record | Available only after a real hardware test |

An artifact keeps its class; reviewer verification is recorded separately. A file hash checks integrity, not source authenticity. Capture status and review status are distinct.

## Feature inventory and gates

### Release 1: usable local-first audit studio

- Responsive workspace: dashboard, project setup, sample audit, run creation, audit detail, report preview, and settings.
- Device profile registry with Duo-specific geometry/behavior text, version, official references, and editable draft custom profile; clear separation between verified facts and operator parameters.
- Evidence class selector and separate states: capture status (not started, configuring, capturing, partial, blocked, complete) and review status (unreviewed, in review, approved, rejected). Evidence class is immutable per artifact, while reviewer verification is a separate field. Show limitations prominently.
- Web-rendered route: a human dispatches a bounded GitHub Actions Chromium audit against an HTTPS `.vercel.app` origin (up to six paths), downloads its private 14-day artifact, and imports its manifest/screenshots into the studio. No GitHub token enters the frontend. Label the result "Chromium viewport emulation"; never call it Safari, native, simulator, hardware, or a hinge/posture test. An artifact checksum verifies file integrity; imported provenance remains operator supplied until independently attested.
- Native guided-upload route: operator uploads screenshots and supplies build, OS, device, orientation, and provenance. Show "operator supplied" until reviewer verifies details.
- Simulator-import route: accept screenshots/logs from an actual Xcode Duo simulator run, attach command/tool versions and configuration. If no runner exists yet, clearly offer import only.
- Coverage matrix for portrait/landscape, folded/unfolded or relevant states, safe areas, split/resize behavior, keyboard, navigation, dynamic type, light/dark, and core tasks. Distinguish tested, skipped, blocked, and unsupported.
- Finding editor: evidence selection, rule link, severity/confidence, impact, reproduction, proposal, and reviewer decision. Crop/annotation and duplicate grouping are follow-on enhancements unless implemented and verified.
- Rule library focused on foldable layout: safe areas/occlusion, resize/reflow, hinge or fold transition if applicable, viewport assumptions, touch targets, orientation, content continuity, keyboard overlays, image/media layouts, modal/dialog placement, and state preservation. Accessibility checks support these journeys but do not become the main product.
- Report and proposal builders with editable copy and honest evidence labels; sample data clearly labeled as sample. Release 1 delivery is a manually sent export, not automatic email or a hosted private share link.
- Local persistence with schema version, autosave, export/import, backup reminder, and delete control. No claim of cloud sync.
- Privacy controls: consent checklist, private-by-default local previews, and no hidden telemetry. Image/text redaction is a follow-on enhancement unless implemented and verified; users review exports before manual delivery.
- UX quality: polished responsive desktop/mobile layouts, keyboard navigation, loading/error/empty states, accessible contrast, and reduced motion.
- Remote-only development: private GitHub repo, branch protections and review gates where available, GitHub Actions, Vercel preview/production URLs. No local clone or simulator used by the build team.

Release 1 acceptance: a user can complete a sample audit, import their own evidence, edit/approve a finding, see a coverage matrix and caveat, export/restore project data, and produce a useful report/proposal. The manual GitHub Actions capture path is accepted only when an actual run artifact is imported; URL entry alone is pending. The manifest v1 records `schemaVersion`, `evidenceClass`, `target` (origin and paths), `environment` (Chromium version, Ubuntu runner, hardware false), `startedAt`, `finishedAt`, `captures` (path, state, viewport, title, screenshot and SHA-256), `findings`, and `axe`. Runner errors are reflected in job status; import must not turn a failed job into a complete audit. A browser layout grid does not validate hinge, posture, native behavior or Safari.

### Next: reliable capture and team operations

- Auth, organizations, roles (owner/editor/reviewer/client), isolated tenants, cloud projects, encrypted object storage, signed URLs, retention and deletion controls.
- Automated cloud capture service with job queue, browser/version fingerprints, timeouts, safe URL fetching, rate limits, retries, deterministic viewport profiles, artifact integrity hashes and attestations. This builds on Release 1 manual GitHub Actions dispatch/import.
- Xcode 27.1+ Duo simulator worker on macOS infrastructure; recorded simulator build, OS runtime, app build, automation trace, screenshots, and explicit emulator status. Validate availability and licensing before promising it.
- Native test package guidance, signed artifact ingestion, optional TestFlight/build workflow with owner authorization, and reproducible run recipes.
- AI assistance for screenshot clustering, anomaly suggestions, rule citations, prioritization and draft proposals; grounded in artifacts, human reviewed, measured against labeled examples, with no autonomous unverified finding.
- Side-by-side baseline comparison, regression detection, run diffs, trend views, retest status and issue tracker links.
- CRM and lead workflow: intake form, consent, owner lookup verification, contact timeline, share links, proposal templates, export to CRM, and controlled email integration.
- Collaboration: comments, reviewer signoff, client feedback, audit trail, notifications, and branded report review.
- Commercial operations: billing, free audit quotas, paid team tiers, metering and abuse prevention.
- Security and quality gates: threat model, SSRF defense, upload scanning, content security policy, dependency scanning, tests, observability, uptime and backup restore drills.

Next acceptance: an authenticated team can commission a reproducible capture, inspect artifacts and statuses, approve a report, send via explicitly configured integration, and safely delete the client data.

### Later: scalable product group

- Public self-serve audit intake and agency marketplace; white-label multi-client portals and custom domains.
- Reusable device-profile/agent-skill kit: signed, versioned profile packages, capability declarations, validation harness, compatibility matrix, and contributions for new devices.
- Hardware lab evidence with custody, device serial class, OS/build, camera/screen recording, environmental notes, and independent verification. Only claim hardware validation after physical testing.
- Expanded native automation and user journey scripts, multilingual/localization scenarios, content stress generators, privacy-preserving visual diff and triage.
- Design-to-implementation handoff: component recommendations, Figma links, code snippets, work orders and implementation verification.
- Newsletter of exemplary foldable designs with opt-in submissions, editorial approval, usage rights, attribution and separate public assets.
- Aggregate anonymous benchmark insights only after explicit consent and privacy review.
- API, webhooks, enterprise SSO, audit log export, service-level controls and procurement support.

Later acceptance: each added evidence source passes provenance tests; external publication or automated contact has explicit consent and editorial approval.

## Rollout and success measures

- Phase 0: establish factual source register, evidence taxonomy, demo scenarios, risk register, and remote repository/deploy foundation.
- Phase 1: implement the local-first vertical slice, manual GitHub Actions browser audit and Vercel UI; review an imported run and sample report. Measure report completeness, task completion and misleading-claim defects.
- Phase 2: automate the manual browser capture workflow and store immutable artifacts. Measure capture success by target class, retry rate, reproduction rate and reviewer rejection rate.
- Phase 3: add authenticated cloud/team workflow and simulator infrastructure if technically/economically feasible. Measure time from intake to approved report, retest closure, owner response and paid conversion.
- Phase 4: add reusable kit, hardware evidence and editorial distribution when demand and governance justify them.

North-star metric: number of reviewer-approved, evidence-backed foldable findings that an app team can reproduce and resolve. Supporting metrics: report completion time, coverage clarity, false-positive rate, proposal acceptance, retest resolution, backup restore success, and user trust. Avoid optimizing raw generated finding count.

## Nonfunctional requirements

- Truthfulness: no evidence-class upgrade by inference; unknown provenance stays unknown; sample/demo content is unmistakable.
- Reliability: no silent lost work; schema migration preserves prior exports; failed capture retains errors; exports are parseable and restorable.
- Security: private repository and projects; no secrets in frontend or artifacts; safe URL ingestion; least privilege; upload limits and redaction.
- Performance: interactive UI under ordinary desktop/mobile conditions; large image thumbnails lazy loaded; report export shows progress.
- Accessibility: keyboard operation, semantic controls, focus states, readable contrast and alt descriptions for evidence.
- Cost: run-heavy capture, AI and simulator functions are quota controlled and budget observable before rollout.
- Portability: machine-readable project/report format, versioned schemas, and documented migration paths.
