# Architecture and evidence contract

## System boundary

Release 1 is a Vercel-hosted UI sourced from a private GitHub repository. It stores a user's projects in that browser and supports explicit export/import. It has no shared database or server-side custody unless a later backend is provisioned. The UI can demonstrate capture workflows and ingest genuine artifacts, but it must never imply a capture occurred merely because a target URL was entered. A remote capture runner is a separate deployment milestone.

A later service layer adds authenticated organizations, metadata database, object storage, capture workers, queues, and integrations. The server owns access decisions and immutable run records; the browser renders and edits drafts. GitHub Actions builds/tests; Vercel hosts previews and production; branch and deployment credentials are restricted.

## Core bounded contexts

- Project and contact: app identity, authorized audit scope, owner, consent, private visibility.
- Profile and rules: versioned device/OS/layout model, capability matrix, official citation, rule ID and version.
- Run and evidence: environment, capture recipe, status, timestamps, artifacts, checksums, provenance and failures.
- Coverage: matrix cells for scenario and evidence state (tested/skipped/blocked/unsupported).
- Finding and review: artifact regions, observation, rule citation, severity, confidence, reproduction, fix, disposition and reviewer.
- Report and proposal: selected reviewed findings, generated copy, editable scope, recipient, export metadata and version.
- Follow-up: outreach approval, activity, response, implementation and retest linkage.
- Publication (later): separately consented editorial assets and rights.

## Evidence classes

| Code | Meaning | Minimum provenance | Allowed claim |
| --- | --- | --- | --- |
| WEB_RENDERED | Remote or local browser rendered a URL at specified viewport | Browser engine/version, viewport, URL, capture time, screenshot, run recipe | "Web-rendered at this viewport" |
| NATIVE_UPLOAD | Operator supplied native app screenshot/video | Claimed app build, OS, device, orientation, source, timestamp, uploader | "Operator-supplied native evidence"; unverified fields marked as such |
| SIMULATOR | Recorded Xcode simulator run | Xcode/runtime/simulator model, app build, commands/trace, artifact hashes | "Tested in iPhone Duo Simulator" only for an actual run |
| HARDWARE | Physical device run | Device model, OS/build, operator, capture chain, artifact hashes | "Hardware tested" only after physical run |

An evidence class is immutable for an artifact. More rigorous evidence requires a new artifact and run, not relabeling. A single report may include multiple classes; each finding points to its evidence. Captures can be partial or blocked. Claims render from the linked evidence, not an editable badge.

## Suggested versioned data model

Project {id, schemaVersion, name, targetKind, target, owner, consent, visibility, createdAt, updatedAt}
Profile {id, version, sourceRefs[], platform, osRange, geometry, postures[], capabilities[], limitations[]}
Rule {id, version, profileIds[], title, rationale, citation, check, suggestedFix}
Run {id, projectId, profileId, profileVersion, route, recipe, status, startedAt, endedAt, environment, error, coverage[]}
Artifact {id, runId, evidenceClass, uri, mime, dimensions, sha256, capturedAt, provenance, redactions[]}
Finding {id, projectId, runIds[], artifactRefs[], ruleId, ruleVersion, region, observation, expected, reproduction, impact, severity, confidence, proposal, disposition, reviewer, reviewedAt}
Report {id, projectId, revision, includedFindingIds[], coverageSnapshot, caveats[], narrative, generatedAt, approvedAt, exportRefs[]}
Proposal {id, reportId, problemMapping[], deliverables[], assumptions[], exclusions[], milestones[], acceptance[], priceDraft, approval}
Activity {id, projectId, kind, actor, time, authorization, payloadRef}

IDs are stable, dates use ISO 8601 UTC, schema versions are explicit, and imports validate then migrate. A report snapshots profile/rule versions and evidence references. Mutations have audit entries in the cloud phase; local phase records basic change history. Deleting a project removes local records and attached blobs; exported files remain under user control.

## Run state machine

DRAFT -> CONFIGURING -> CAPTURING -> AWAITING_REVIEW -> APPROVED -> ARCHIVED.
CAPTURING may transition to PARTIAL or BLOCKED with a reason and artifact count. PARTIAL can be reviewed with an explicit coverage caveat or retried as a new run. APPROVED means a reviewer signed off on the run's evidence and report; it does not mean the app passed every rule. No state is silently inferred from form completion.

## Capture and analysis pipeline (future remote worker)

1. Validate target and consent. URL fetches reject private/internal addresses, redirects to such addresses, unsafe protocols and excessive content.
2. Queue a recipe pinning profile version, engine/runtime, dimensions, locale, state and journey.
3. Worker executes with network/time/size limits and captures artifact, metadata, logs and status.
4. Store immutable evidence with checksum and least-privilege access.
5. Deterministic checks produce candidate observations; AI may propose candidates with source regions and rule IDs.
6. Reviewer decides findings; report compiler includes only approved findings and truthful caveats.
7. Export/share service creates a revocable private link or downloadable artifact, subject to consent and access checks.
8. Follow-up/retest produces a new run and links resolution to prior finding.

No image-only classifier can assert native resize behavior, animation continuity, hardware ergonomics or Safari behavior without the relevant capture. Confidence is separate from severity. AI output is untrusted data and prompt-injection resistant: it cannot authorize outreach or alter evidence provenance.

## Security and privacy

Release 1: browser-local data can be lost on browser cleanup and is accessible to anyone with that browser profile. Explain this in the UI and prompt for backup export. Avoid external analytics, remote image upload, or storing client screenshots in the source repo. Sanitize user text in rendered reports. Ensure uploaded files are type/size checked; avoid embedding unsafe HTML. Sensitive export files are the user's responsibility until cloud storage exists.

Cloud phase: auth and tenant isolation; object storage separated by organization and project; short-lived signed access; server-side authorization on every read/write; encryption in transit/at rest; retention policy and deletion; audit log; rate limiting; malware and file validation; SSRF protection; logging without client secrets; secret rotation; dependency and vulnerability scanning; backup and restore tests. Public newsletter content uses separately approved copies and rights records. Do not put API keys in Vercel client variables or GitHub source.

## Quality and observability

Unit tests validate schema/migrations, claim compiler and run transitions. Integration tests cover import/export, report generation, permissions and safe URL rules. End-to-end tests cover a sample audit, real upload, blocked run and backup restore. Visual checks cover desktop/mobile and key scenarios; accessibility checks cover keyboard/focus and contrast. Remote workers record job IDs, profile versions, queue latency, duration, artifact counts, failure category, and cost with no sensitive payload in logs. Error budgets and alerts follow actual usage.

## Deployment and remote work

All implementation is committed through GitHub API to the private repository; GitHub Actions performs checkout, install, lint, tests and build remotely. The Vercel project is already created and linked to the private repository with framework Vite; it will expose preview and production links after deployments. A deployment is verified against its commit SHA and the rendered UI. Source review occurs before merge. The build team does not clone, run simulators or create project artifacts on the user's disk.
