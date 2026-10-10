# Decisions and source register

## D1. Product scope

Build a foldable readiness audit studio and agency lead workflow based on the October 9, 2026 IdeaBrowser "iPhone Duo-proof apps" email. Generic accessibility findings are included only when tied to the foldable journey. Why: the differentiator is verifiable device-transition evidence and actionable design proposals.

## D2. Evidence honesty

Use WEB_RENDERED, NATIVE_UPLOAD, SIMULATOR and HARDWARE evidence classes with distinct provenance. A report can say "iPhone Duo Simulator" only after a real Xcode simulator run; it can say "hardware tested" only after physical testing. Web viewport screenshots are not Safari/native/hardware evidence. A URL field is not capture evidence. Why: false validation claims would undermine the audit and mislead app owners.

## D3. Local-first first release

Ship an immediately usable UI with browser-local project storage, backup export/import and explicit limitations. Cloud auth/storage waits for credentials, cost controls and tenant security work. Why: this lets the user try the whole audit workflow through Vercel without inventing backend capabilities. Browser-local data requires user-controlled backup.

## D4. Device profiles and rules

Version profiles and rule packs independently. Store source URLs and effective date. Preserve the versions used by each run/report. Why: OS/device behavior changes and future devices must not retroactively change old audit claims.

## D5. Human review and outreach

AI may draft candidate findings and proposals, but a human approves factual findings, final reports and outreach. No automatic email or publication. Why: artifacts can be ambiguous and contact/publication carry reputational and privacy consequences.

## D6. Private remote delivery

Implement solely through a private GitHub repository, GitHub Actions and Vercel deployment. Do not clone/build on the user's disk. Why: user explicitly reports low disk space. Ephemeral API calls are acceptable; project files live in GitHub. Review commits and verify deployed SHA.

## D7. Evidence coverage

A coverage cell records tested, skipped, blocked or unsupported, and the route/evidence class. Capture status may be partial or blocked; review status is tracked separately. Why: a neat report must not hide missing postures or inaccessible journeys.

## D8. Manual browser runner and delivery

Release 1 uses a private GitHub Actions Chromium runner manually dispatched against an HTTPS Vercel origin. The operator downloads its short-retention artifact and imports the manifest/screenshots; no frontend GitHub token is used, and artifacts are never committed. An imported checksum confirms integrity but does not attest the capture source. Report delivery is a manually sent export after human review. Phase 2 automates capture with an attested cloud service.

## D9. Proposal quality

A proposal links each deliverable to one or more approved findings, includes specific design changes, assumptions, acceptance checks and retest plan. Why: the email's agency lead magnet is valuable only when its proposal follows observed defects.

## Open decisions with triggers

- Exact official Duo geometry, postures and iOS behavior: capture only from current Apple documentation when implementing the profile; if not verified, mark field unknown.
- Browser capture worker: choose vendor/runtime after a proof of provenance, URL safety and cost.
- Native simulator infrastructure: choose a macOS runner after confirming Xcode/runtime availability and legal/operational constraints.
- Backend provider and auth: select after tenant/security design and cost estimate.
- Newsletter and CRM: activate only with explicit owner consent, rights and outreach controls.
- Pricing: validate with agency and developer demand before hard coding a commercial model.

## Source register

- IdeaBrowser email, October 9, 2026, subject/concept "iPhone Duo-proof apps": free foldable audit; agent captures broken screens; sends evidence report and design proposal; reusable agent skill kit for new devices; optional newsletter of best designs. Internal brief supplied by repository owner; do not publish raw email or contact details.
- Apple Newsroom, iPhone Duo announcement and October 23 availability: https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/ (verified October 9, 2026).
- Apple Developer, preparing for iPhone Duo: https://developer.apple.com/iphone-duo/prepare/ (verified October 9, 2026). Includes Xcode 27.1 simulator and iOS 26 compatibility presentation versus iOS 27 resizing context; quote precise requirements in rules only after page-level verification.
- Apple Human Interface Guidelines, Designing for iPhone Duo: https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo (verified October 9, 2026).
- Apple Developer Tech Talk: https://developer.apple.com/videos/play/tech-talks/111461/ (verified October 9, 2026). Rules must link to precise applicable guidance and avoid overstating requirements.

## Review record

Four planning debates with Claude were completed before authoring. They converged on explicit evidence classes and run status, rule-linked design proposals, private client evidence, versioned profiles, remote delivery, and a full staged feature inventory. A later debate drifted toward generic accessibility auditing; this decision log retains foldable readiness as the product center. Document review and implementation reviews are recorded in commits or pull requests.
