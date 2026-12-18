# Changelog

MilGrad is continuously maintained as one beta application. Routine updates are recorded by date; historical version names below are retained for traceability. Not every commit has been deployed publicly.

## December 18, 2026 — Credit estimates and education guides

- Added a free calculator with a pending-credit handoff for new plans, five new guides and expanded Army education resources.
- Updated search descriptions, planner links and sitemap. Added optional aggregate reporting, weekly comparison SQL and isolated browser and database tests.

## November 28, 2026 — Student planning and opportunity tools

- Added a public searchable starter index of eight selected UMGC Sophia, CLEP and DSST equivalencies, checked against published provider/university sources. No mappings are assumed for other institutions; credits remain candidates until accepted against the student's degree audit.
- Added eight official education, apprenticeship, spouse employment and transition resource references with audience/category/search filters. These are research starting points, not live vacancies or benefit eligibility determinations.
- Added two-degree comparison with independently entered estimates and career/accreditation review, temporary academic deadline calendar with up to 30 all-day events and iCalendar export, and five return-to-study checklists.
- Linked the five tools from the education readiness hub. 28 isolated/static checks passed and 34 inline scripts parsed across five pages. The calendar UTF-8 folding test used a stand-in encoder for the isolated runtime; actual browser export/import remains to be tested.
- No tracking scripts, database tables, persistent browser storage or hosting changes. Visitor reporting can be reviewed via existing Namecheap AWStats; actual traffic totals were not accessible. Mobile performance, dedicated articles and wider browser/accessibility/security verification remain pending.

## November 28, 2026 — Search discoverability and technical SEO

- Audited all nine public HTML pages; updated unique titles and descriptions, self-referencing HTTPS canonicals, crawler directives, and public-facing metadata. Added consistent Open Graph and Twitter metadata to seven search-focused pages.
- Added WebSite, Organization, WebPage and visible breadcrumb structured data where applicable; expanded homepage tool discovery and cross-links between all six educational guides. Updated sitemap with the seven canonical search-focused URLs and actual modification dates; public crawling allowed, staging path excluded from crawling.
- Twenty static checks passed, including page metadata, sitemap coverage, structured data parsing, crawlable links, deployment allowlist and internal anchor resolution. 32 inline JavaScript scripts parse.
- Existing production hosting redirects, response headers, real mobile performance, search engine indexing and webmaster verification remain unverified. No DNS records, search console accounts, database or tracking changes.

## November 28, 2026 — Academic recovery, civilian transition and career development

- Added 4.0-scale GPA recovery estimates using cumulative GPA-bearing credits, projected grades, required future GPA and attainable target checks. Grade replacement, institutional rounding, academic standing and aid eligibility require school review.
- Added military-to-civilian transition checklist covering three horizons, eight career interests and three education objectives; 72 combinations. Added seven credential research fields and five issuer-linked named credentials. Added six service-specific promotion education reference guides without estimating promotion points or eligibility.
- Expanded official transfer policy directory by four institutions (SNHU, TESU, Excelsior, Liberty), bringing public policy summaries to eight institutions, and added two specific degree records for 21 total. No new course-level equivalencies claimed; policy ceilings are not awarded credits.
- Added academic-plan-aware next-action reminders to the signed-in degree overview and support links in Education Navigator. Uses current in-memory plan, no added storage or account data passed to public tools.
- 28 isolated/static checks passed; 30 inline scripts parse across four modified pages. Official branch, institution and issuer sources consulted. Browser and production functionality remain unverified; no database or SEO changes.

## November 28, 2026 — Graduation pathways, affordability and advisor preparation

- Added a public graduation accelerator comparing current pace, faster school-only pace and conditional transfer-assisted pace. Uses confirmed applicable credits, remaining mandatory institutional credits, verified overlap, remaining transfer allowance, school/funding limit, study hours and session frequency. Unknown or inconsistent audit inputs block the estimate; unconfirmed transfer credits are never counted as earned.
- Added full remaining-degree affordability scenarios for per-credit and per-paid-term tuition, fees, materials, alternative coursework costs, confirmed and possible non-loan aid, and personal budget gap. Transfer-route estimates can populate the credit-based cost calculator, but do not assume prices or approved funding.
- Added tailored academic advisor agendas for four audiences, four education stages, five goals and six obstacles, plus copyable reports. Linked all three tools from the public education hub and signed-in Education Navigator without passing account data.
- 24 isolated calculation/agenda checks and 8 static integration checks passed; 26 inline scripts parse across the three changed pages. No database, hosting allowlist or SEO metadata changes. Actual course availability, institutional approvals, browser interactions and deployment remain unverified.

## November 28, 2026 — Feedback administration and staging checks

- Improved signed-in feedback inbox with category/status filtering, search by report reference, subject and message, clearer timestamps and report references. Search covers the latest 100 loaded reports.
- Read-only production policy review confirmed feedback RLS and denied anonymous read/insert/update; no production administrator or feedback rows were present at review time. Production submission flag remains disabled.
- Exercised existing staging database permissions with temporary fictional users in a rolled-back transaction: own-report submission/read, cross-account denial, non-admin update/summary denial, admin status/reply and summary, and denial of other users' student plans. Verified zero remaining fixture rows.
- Enabled feedback only in the isolated staging configuration file in main. This is source configuration, not a deployed staging browser test. No new tables or production database writes. Fifteen scripts parse and 11 isolated/static inbox checks passed.
- Production activation requires owner-designated administrator, browser verification and approved data-handling/retention arrangements.

## November 28, 2026 — Beta usability and first-semester support

- Added public beta testing with five fictional student scenarios, structured feedback preparation, manual private sharing and no new storage or network submission.
- Added return-to-topics links to nine education sections and corrected guided assessment handoff so old answers do not silently carry over. Existing temporary roadmaps require confirmation before replacement.
- Added a 16-step first-semester checklist, progress, copy and reset controls; linked it from the education hub.
- Recorded the prior mobile navigation correction: scoped white links to the dark header, responsive button grid, 48px minimum targets, and color contrast checks.
- Thirteen isolated/static checks passed; ten scripts across the two changed pages parse. Real-browser checks, current deployment and account security remain outstanding. SEO and Supabase unchanged.

## November 27, 2026 — Integrated beginner education journey

- Added a four-question guided entry point with stage-, goal-, affiliation- and obstacle-aware next steps and handoff to the full readiness assessment. Career and affiliation choices also populate program and benefit filters.
- Expanded the occupation starter directory to 20 references across six branches (Space Force title-only); new Navy, Marine Corps, Coast Guard and Space Force records source-linked. Fixed an exact-code search issue found during verification. Full occupational crosswalk remains external.
- Added official policy comparison for UMGC, AMU, WGU and ASU; conditional military rates and transfer limitations distinguish quoted costs and applicable credits from advertised rates. Added three-school comparison ranked only by confirmed requirements and quoted-period net cost.
- Added three dated BLS national wage/outlook examples, beginner college mini-lessons and benefits counseling questions. Existing admissions navigator, commissioning questions, glossary and nine-stage journey remain integrated. No new storage, paid service or deployment files.
- Seven hub scripts parse and 21 isolated/static checks passed after exact-code fix; cross-page anchors checked against source. Live website could not be retrieved with available web access; browser interaction, accessibility, authenticated security and deployment remain unverified. Do not expand public invitations until release acceptance.

## November 27, 2026 — Occupation, career and education action planning

- Added searchable starter occupation directory with nine source-linked Army and Air Force specialties and handoff to the existing career discovery form. The degree areas are research suggestions, not an official occupation crosswalk; other services and unlisted codes link to O*NET.
- Added six BLS-linked civilian career examples, typical entry education, four credential-type explanations, and 12 additional official program references (19 total across UMGC, WGU, ASU and AMU).
- Added a temporary readiness action dashboard with reviewed-step count, next unchecked action, and a plain-text roadmap download including resource links and checklist progress. Added international education guidance for military spouses and other applicants.
- All five scripts parse; 18 source/isolated logic checks passed, including occupation searches, program filters, IDs, anchors and export integration. Browser downloads, actual layout, official benefit approval and live security remain unverified. No new files needed for hosting or database changes.

## November 27, 2026 — Admissions navigator and specific program research

- Added a tailored admissions plan with six educational backgrounds, four program levels, three application stages and three records statuses; includes copyable next steps.
- Added seven selected bachelor’s program references from UMGC and WGU official pages, with field and format filters and explicit no-match handling.
- Added user-entered school fit checks for exact degree, format, accreditation, transfer review, benefit approval and same-period budget versus written costs and confirmed applicable non-loan aid. Missing answers remain unresolved; no automatic eligibility or accreditation claims.
- Added branch-specific commissioning counseling questions for three education stages and expanded the plain-language glossary from 25 to 42 terms. Connected readiness roadmap to the deeper tools and ongoing graduation planning. Official O*NET crosswalk is linked rather than integrated.
- All four scripts parse, unique IDs and local links checked, and 12 isolated admission, program filtering and school fit cases passed. Live browser, deployment and account security verification remain pending. No database changes.

## November 27, 2026 — Funding and education continuity tools

- Added a seven-service/component TA preparation walkthrough for new and returning students, with eight checklist steps and copyable reports. No hardcoded approval windows or funding limits.
- Added four goal-based military spouse education pathways, using current official SpouseWorks (formerly MyCAA), VA and federal aid resources.
- Added scholarship resource filtering and a temporary tracker for up to 30 user-entered opportunities, deadlines, amounts and statuses. Confirmed totals are self-reported and not award determinations.
- Added a public study workload calculator comparing one to four equal-load courses from editable duty-day, off-day, buffer and course demand assumptions.
- Added nine PCS/duty transition and enrollment-status combinations with tailored seven-step checklists, copyable reports and a school message template.
- Cross-linked from public readiness and duty station guides. No new deployment files, storage or Supabase resources. New scripts parsed successfully; browser and production verification remain pending.

## November 27, 2026 — Public transfer credit review worksheet

- Added a no-account worksheet on the existing transfer credit guide for up to 40 candidate, pending, reported applicable and rejected/not-applicable learning records, with source, equivalency code, credit amount and requirement category.
- Separate credit totals exclude incomplete and repeated-identifier entries. Different titles or codes may still overlap; users must reconcile with official degree audits.
- Added copy and print advisor review reports, advisor questions and links from the education readiness hub. Entries stay in page memory; no database or new deployment files.
- JavaScript syntax and DOM ID references checked; browser functionality and Namecheap deployment remain pending.

## November 27, 2026 — Education discovery and readiness hub

- Added a public no-account-needed readiness assessment with personalized ordered steps, affiliation-aware official guidance, copyable roadmap and study-hour planning.
- Added seven career interest directions, official military occupation search links, eight-step admissions checklist, ten military and family affiliation guides and six branch commissioning reference cards.
- Added a selected five-school program research directory with interest and learning-format filters, and a two-school quote comparison using user-entered charges, confirmed applicable non-loan aid and officially applied transfer credits.
- Added a searchable 25-term education glossary. Public guidance is plain-language and does not claim to determine eligibility, accreditation, official transfer decisions or commissioning selection.
- Linked the hub from the homepage, Education Navigator and public education/funding guides; updated sitemap and production deployment allowlist. No new database or service; assessment and comparison answers remain in page memory.
- Source syntax and static integration checks passed; browser and production deployment remain pending. School matching is a limited research shortlist, not verified comprehensive degree-level matching.

## November 27, 2026 — New duty station education starter guide

- Added a public, no-account-needed education center finder with 18 selected office references, location and branch filters, former installation-name aliases, official office links and MilitaryINSTALLATIONS / Army ACES fallback directories.
- Added a first-month education roadmap, Army first-time TA guidance, temporary appointment preparation checklist, and copyable counseling request.
- Added prominent homepage and Education Navigator links, public guide cross-link, sitemap entry and production deployment allowlist.
- Location searches and checklist selections are temporary; no new database records, device location permission, or Supabase resources.
- Directory coverage is selected, not exhaustive; official offices must verify local procedures, appointment availability and eligibility. The public-page script and existing application scripts pass syntax parsing; live deployment and browser testing remain pending.

## November 27, 2026 — Permanent product identity

- Standardized public branding to MilGrad, including homepage SEO and social metadata, navigation, feedback copy and public guide calls to action.
- Retained discreet beta-stage disclosures and existing legal acknowledgments; no changes to policy version, authentication, database configuration, domain, app manifest identity or repository history.
- Namecheap deployment and live verification pending.

## November 27, 2026 — Search discovery and public education guides

- Improved the homepage title, meta description, canonical URL, social sharing text, and WebSite structured data.
- Added four public, static, responsive guides covering military education planning, military transfer credits, tuition assistance and college funding, and graduation planning. Each includes a unique title and description, official resource links and related guide links.
- Added robots.txt and a five-URL XML sitemap. The staging folder is excluded from the sitemap and disallowed for crawling; this does not guarantee deindexing or access control.
- Updated the main-only deployment allowlist and rollback backups for all seven SEO files. No Supabase changes, tracking scripts or new service charges.
- Verified the source titles, descriptions, canonical URLs, sitemap entries, homepage links, structured data JSON and deployment file entries. Fifteen existing executable scripts passed syntax parsing.
- Namecheap deployment, live HTTP checks, Search Console ownership verification and indexing remain pending. Google rankings and social previews are not guaranteed. The public homepage could not be fetched through the web tool during this review.

## November 27, 2026 — Inactivity sign-out

- Added a two-hour browser inactivity limit with a warning five minutes before sign-out.
- Genuine visible-page interactions extend the timer; token refreshes and automatic saves do not.
- A local session-specific activity marker supports reloads and tabs sharing the same browser storage. Expiry immediately clears the private workspace and attempts Supabase local-scope sign-out. Unconfirmed cloud edits may be lost.
- Eight mocked timer checks passed; live browser and offline behavior still need verification. This is not a server-enforced inactivity policy; sleeping tabs are checked when execution resumes. No paid Supabase feature was added.

## November 27, 2026 — Academic intelligence and platform tools

**Status:** Committed to main; hosting deployment and end-to-end browser verification pending.

- Added UMGC Psychology, Cybersecurity Technology and Accounting 2026–27 published major outlines, credit-category comparison, source links and guarded checklist import. Catalog year selection is saved; other years remain reference-only pending verification.
- Added 15 selected Sophia–UMGC equivalencies with actual listed credit values, including labs and calculus.
- Added 25 selected UMGC CLEP and DSST exam mappings with published scores, levels and applicable exam-date caveats, searchable by exam type or course code. Study.com resource links included. Candidate imports do not award credit and prevent duplicate tracked course codes.
- Added military transcript evaluation checklist, potential duplicate-title alerts and graduation readiness review.
- Added saved course readiness reviews, manually recorded prerequisite codes, linked personal requirements, workload limits, prioritization strategies and next-session shortlist transfer. Course changes invalidate readiness reviews. Recommendations are deterministic and advisor-review dependent, not AI-generated academic decisions.
- Added remaining gross tuition and transfer savings scenarios bounded by known residency and upper-level gaps; excludes term-based pricing and aid.
- Added global tool search, stage-aware first-use guides, private JSON archive export, home-screen installation guidance, manifest and scalable icon. Browser install support varies; no offline caching or service worker.
- Added gated feedback responses and administrator-only aggregate status counts. The migration was applied to existing production and staging databases; no new project or table was created. Anonymous response access and summary execution are blocked; existing production counts remained 4 accounts and 2 plans.
- Feedback activation and permanent deletion remain disabled; administrator identity/designation, privacy approval, live isolation and end-to-end tests remain outstanding. Broader institution and historical catalog coverage, full platform statistics and installability validation remain future work.
- All 15 inline JavaScript blocks parsed successfully; no full browser testing performed.

### Academic reference sources checked November 27, 2026

- [UMGC Psychology](https://www.umgc.edu/online-degrees/bachelors/psychology), [Cybersecurity Technology](https://www.umgc.edu/online-degrees/bachelors/cybersecurity-technology), [Accounting](https://www.umgc.edu/online-degrees/bachelors/accounting), [degree requirements](https://www.umgc.edu/online-degrees/bachelors/requirements).
- [Sophia UMGC partner table](https://umgc.sophia.org/), [UMGC CLEP](https://www.umgc.edu/transfers-and-credits/fast-paths-to-credit/credit-by-exam/clep), [UMGC DSST](https://www.umgc.edu/transfers-and-credits/fast-paths-to-credit/credit-by-exam/dsst), [Military OneSource JST guidance](https://www.militaryonesource.mil/benefits/joint-services-transcript/).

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
