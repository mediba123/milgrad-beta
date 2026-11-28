# Changelog

MilGrad is continuously maintained as one beta application. Routine updates are recorded by date; historical version names below are retained for traceability. Not every commit has been deployed publicly.

## November 27, 2026 — Academic planning and feedback development batch

Thirty scoped enhancements were implemented in main. These are functional enhancements, not thirty independent releases. Hosting deployment and browser acceptance checks are pending; the feedback UI remains disabled by configuration until privacy review and administrator designation are completed.

1. Create and save multiple future academic sessions.
2. Assign planned courses to future sessions.
3. Unassign courses without deleting them.
4. Enforce session credit capacity.
5. Flag overlapping session dates.
6. Remove stale session course references.
7. Export future session start and end dates as an ICS calendar.
8. Create and save personal academic deadlines.
9. Categorize deadlines by registration, funding, exam, graduation or other.
10. Complete or reopen deadlines.
11. Filter deadline views by completion status.
12. Remove individual deadlines.
13. Export outstanding deadlines as an ICS calendar.
14. Show upcoming commitments on the overview with days remaining or overdue.
15. Show tracked course and credit totals by status.
16. Flag completed-but-unconfirmed courses, unknown levels and pending transfers.
17. Export all tracked courses to CSV.
18. Export unconfirmed courses to a separate CSV.
19. Edit course details without changing course identifiers.
20. Create personal degree requirements from an official audit.
21. Mark requirements satisfied with explicit verification and reopen them.
22. Categorize and filter personal degree requirements.
23. Display personal requirement completion progress.
24. Estimate a weighted course grade.
25. Calculate the remaining grade needed to reach a target.
26. Estimate cumulative GPA on a 4.0 scale.
27. Compare course load against study-hour and school limits.
28. Integrate a consent-based student feedback submission form (gated).
29. Integrate private student submission history and status tracking (gated).
30. Integrate a restricted administrator feedback inbox, status changes and filtering (gated).

Saved sessions, deadlines and personal requirements use the existing account plan JSON with bounded fields and backward-compatible parsing. No additional Supabase project or paid service was created. The previously installed production feedback and administrator tables are reused. Existing policy version and account deletion gates are unchanged. Syntax parsing passed for all eleven inline scripts; runtime and cloud sync tests remain pending. Calendar identifiers are validated and course tracker entries are capped at the existing saved-plan limit.

## November 27, 2026 — Education benefits and financial aid

- Added military-affiliation filters and official education-benefit resources for service members, Guard/Reserve, veterans, spouses, dependents and other students.
- Added current SpouseWorks Scholarship (formerly MyCAA) terminology and official VA benefit comparison resources.
- Added a financial-aid gap calculator separating tuition-only aid, flexible aid and personal funds.
- Added a scholarship and financial-aid resource directory.
- No new Supabase resources. All new calculator inputs are temporary; no benefit applications are submitted.
- JavaScript syntax parsing passed; end-to-end browser verification remains pending.

## November 27, 2026 — University discovery and academic guidance

**Status:** Committed to main; hosting deployment and browser verification pending.

- Adopted a single MilGrad beta product label, with dated development updates instead of a new version name for every feature.
- Expanded school discovery from five to thirteen institutions using official university resource pages.
- Added school search and a shortlist-only filter, compatible with existing saved school comparisons.
- Added a categorized transfer resource center, including military transcripts, ACE recommendations, CLEP and DSST.
- Added an advisor transfer-review message generator; drafts stay in the browser.
- Added a plan-aware academic action center and course tracker search, source and status filters.
- Clarified that the per-credit affordability comparison does not model WGU term pricing.
- No additional Supabase tables, requests, paid services or changes to saved-plan schema.
- Seven inline JavaScript blocks passed syntax parsing; end-to-end testing remains deferred.

### Earlier planning improvements (historically V7.2)

**Status:** Committed to main; Namecheap deployment and browser verification pending.

- Added degree-credit requirement gap checks to the degree tracker.
- Added a graduation timeline explorer with selectable session workload, breaks and optional estimated end dates.
- Added a funding affordability comparison based on saved tuition assumptions and a user-entered budget.
- Added a weekly study-workload comparison based on saved study hours.
- What-if inputs remain temporary and reset when switching accounts; no new database tables, storage, external requests or paid services are required by these features.
- Existing student data format and authentication configuration are unchanged. Full browser and live acceptance testing deferred.

## V7.1 — Privacy and authentication candidate

**Status:** merged into main; production database migration applied. Account deletion and mandatory signup hook remain inactive pending validation.

- Added age-screening interface and signup eligibility attestation.
- Added draft beta privacy notice and navigation links.
- Changed the Supabase client dependency to a locally hosted pinned file.
- Improved authentication error handling, submission locking and recovery cancellation.
- Reviewed six legal/privacy risk categories. Legal review and live security verification remain open.

## V7 — Refined student experience

**Status:** owner reports deployment to GitHub and Namecheap.

- Retained navy, teal, mint and off-white; refined wordmark, typography and navigation.
- Added profile and account settings, name fields, password confirmation and visibility controls.
- Added email and password management, planning-data export and manually shared feedback.
- Preserved academic planning workflow.

## V6 — Student experience

Responsive visual refresh, grouped navigation, adaptive mobile tabs, save-state indicators, print styling and accessibility improvements.

## V5 — SmartPath

Initial school comparisons, curated degree and transfer mappings, planning scenarios, semester planning and export improvements.

## V4 — Adaptive journey

Education lifecycle stages and stage-specific guidance, with continued access to academic tools.

## V3 — Guided onboarding

Beginner-friendly setup, plain-language credit requirements and editable degree defaults.

## V2 — Account beta

Supabase authentication and account-linked planning storage.

## V1 — Academic planning prototype

Initial standalone academic tracker and planning workspace.
