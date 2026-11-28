# Testing and release acceptance

## Evidence status

| Check | Status |
| --- | --- |
| V7 desktop and mobile Chromium prototype checks | Previously reported passed |
| V7 account-management flows with simulated backend | Previously reported passed |
| V7.1 simulated age screening and auth flows | Previously reported passed |
| Local Supabase dependency served over HTTPS | Owner screenshot shows JavaScript response |
| V7.1 staging homepage / initial functionality | Owner reported working; detailed results not recorded |
| Live authentication, security, data sync and legal review | Outstanding |

Simulated and owner-reported tests are not independent proof of live backend behavior.

## November 27, 2026 — public education hub source checks

- [x] Both education hub scripts parse successfully; static IDs are unique and same-page anchor targets exist.
- [x] Six isolated career-ranking scenarios: matching logistics, switching to tech, civilian goal priority, no selections, experience only, switch with no new direction.
- [x] Five isolated readiness scenarios: new student, cost barrier, time barrier, transfer student, already enrolled.
- [ ] Browser interaction, mobile layout, keyboard/screen-reader navigation and clipboard behavior for new public tools.
- [ ] Confirm public URLs and navigation after Namecheap deployment; verify official links and content accuracy.
- [ ] Test signed-in academic planner and authentication with two fictional accounts before wider invitations.

Source logic checks are not end-to-end browser or live security tests.

## November 27, 2026 — admissions and program research checks

- [x] Four hub scripts parse; static IDs unique and same-page anchors resolve; 42 glossary terms and seven selected program records.
- [x] Twelve isolated checks: first-time, international, graduate and military admissions; competency-based operations filter and unsupported campus filter; exact budget, over budget, unverified accreditation, missing cost, incompatible degree and aid exceeding charges.
- [ ] Validate the new navigator, program selection, school-fit form, commissioning questions, glossary and readiness links in desktop and mobile browsers.
- [ ] Independently verify actual Namecheap deployed commit and official source links; owner reported an earlier hosting update, not deployment of these later changes.

## November 27, 2026 — occupation and action planning checks

- [x] All five hub scripts parse; 18 isolated logic and static integration checks passed (occupation queries, service filters, no-match handling, degree filters, record counts, unique IDs, local anchors, download code and reset integration).
- [ ] Verify occupation-to-career form handoff, action dashboard updates, text download contents, clipboard and mobile layout in real browsers.
- [ ] Verify wider deployment and authenticated account isolation before broadening invitations.

## November 27, 2026 — integrated beginner journey checks

- [x] Seven hub scripts parse; unique IDs, all seven priority sections, and same-page/cross-page anchor targets verified against source.
- [x] Twenty-one isolated/static checks after fixing exact-code search: beginner, spouse, veteran, commissioning, graduation, records and deduplication routes; school ranking, unknowns, over-budget, excess aid, missing costs and failed degree; six-branch coverage, record count, branch-separated CS rating, Space Force title and no-match; static IDs, priority sections and anchor targets.
- [ ] Real browser checks: guided-to-readiness handoff, school comparison, keyboard and mobile layout, download and clipboard. Live URL retrieval was unavailable through the web access used; source checks do not prove public deployment.
- [ ] Verify exact deployed commit, official references, authenticated academic planner, account isolation and security before broader invitations.

## November 28, 2026 — beta usability and first semester checks

- [x] Thirteen isolated/static checks: sample scenario count and valid choices, feedback formatting, no network/storage in beta script, 16 checklist tasks, cross-link, nine return links, roadmap replacement confirmation, mobile contrast fix retained, unique IDs and internal anchors in both pages. Ten scripts parse.
- [ ] Run the five fictional journeys on deployed mobile and desktop browsers; verify clipboard fallback, feedback clearing, guided assessment confirmation and first-semester checklist interactions.
- [ ] Verify authentication and account isolation with dedicated test accounts before inviting substantially more users. Public testers should use fictional information.

## November 28, 2026 — Feedback administration checks

- [x] Production feedback table RLS and grants inspected read-only: anonymous access denied; ordinary users own-report policy; administrator membership separate; summary function security invoker. No administrator designated at review time.
- [x] Staging transaction tested two fictional students and a fictional administrator: own report access, cross-account denial, non-admin update/summary denial, admin response/status and aggregate access, admin denial of other students' academic plans. Rolled back; zero test users, plans, memberships or feedback remained.
- [x] Fifteen inline scripts parse; eleven isolated/static checks for inbox search, category/status, reset, plain-text display and staging/production flags passed.
- [ ] Deploy isolated staging frontend and test real sign-in, reporting, reply, status updates and sign-out cleanup with disposable accounts.
- [ ] Obtain explicit owner account designation, approve feedback data handling/retention, and verify production configuration before enabling live submissions.

## November 28, 2026 — Graduation pathway and affordability checks

- [x] 24 isolated checks: remaining credits, confirmed overlap, workload capacity, three pace scenarios, transfer cap, institutional minimum, zero hours, zero remaining credits, missing and inconsistent audit inputs, unknown transfer duration, confirmed versus conditional funding, excess aid, term pricing, fractional-term rejection, missing quote, optional budget, advisor guidance and all 480 agenda combinations.
- [x] 8 integration checks: unique graduation-page IDs, internal anchors, three links each from hub and signed-in navigator, target IDs, deployment allowlist, route-to-cost handoff and no persistent storage/network calls in new tool logic. 26 inline scripts parse across the three pages.
- [ ] Browser-check form entry, invalid input handling, mobile layout, copy fallback, navigation and route-to-cost handoff after deployment. Compare scenario output with official audits and real course sequences; estimated credit capacity is not an approved course plan or graduation date.

## November 28, 2026 — Academic recovery and career development checks

- [x] 28 isolated/static checks passed: GPA projection, required grades, attainable and unattainable targets, invalid/missing data, six branch guides, seven credential fields, four new transfer policies, 72 transition combinations, five dashboard action scenarios, degree record count, crosslinks, target IDs, unique IDs and internal anchors. 30 inline scripts parse across four changed pages.
- [ ] Browser verification of new forms, responsive layout, links, dashboard changes after plan edits, account switching and sign-out. Compare GPA against official school transcript and repeat policy; verify course applicability and credential eligibility independently.
- [ ] Production deployment and end-to-end authenticated checks remain outstanding. No new database or SEO changes.

## November 28, 2026 — Search readiness checks

- [x] 20 source-level SEO checks: unique titles/descriptions for nine pages, canonicals, index directives, viewport, social metadata, sitemap URLs and dates, crawler and staging rules, structured data, visible breadcrumbs, internal discovery links, deployment allowlist, favicon and fragment targets. All 32 inline scripts parse.
- [ ] Deploy current main to Namecheap, verify HTTPS and HTTP/www redirects, public response status, HTML, robots and sitemap MIME types, absence of server-level noindex, and crawler access to CSS/JS. Protect staging with hosting authentication or appropriate server configuration; robots.txt alone does not prevent indexing or protect sensitive resources.
- [ ] Verify domain ownership in Google Search Console, submit https://mymilgrad.com/sitemap.xml, inspect homepage and individual guides, request indexing and monitor coverage. Connect Bing Webmaster Tools and submit/import sitemap. Do not treat sitemap submission as a guarantee of indexing or ranking.
- [ ] Test real mobile rendering, page performance, Core Web Vitals and social previews. The existing SVG favicon is present; a dedicated share image and live image preview validation remain future improvements.

## November 28, 2026 — Student planning and opportunity tools

- [x] 28 isolated/static checks for eight equivalencies, provider/code filters and unsupported schools, eight opportunities and audience/type filtering, degree comparisons and unresolved requirements, date validity and leap-year handling, iCalendar escaping and UTF-8 line folding (stand-in encoder), return-to-study guidance, crosslinks and unique IDs/anchors. 34 inline scripts parse across five pages.
- [ ] Test mobile and desktop forms, real calendar export/import, navigation and accessibility after Namecheap deployment; verify current school applicability independently. No authenticated browser tests or new production database changes in this phase.

## Acceptance checklist

- [ ] New signup and verification with an external test email; duplicate signup handled without revealing account existence.
- [ ] Password recovery, expired-link handling, cancellation, same-password rejection and successful sign-in with new password.
- [ ] Profile updates, email-change verification and current-password checks.
- [ ] Age screening and appropriate server-side safeguards; review existing-account eligibility and underage-data handling.
- [ ] Two dedicated fictional accounts cannot access or modify one another's plans; anonymous access denied, including direct API checks.
- [ ] Save, sign out, reload, cross-device restoration and failed-network recovery behave correctly.
- [ ] Academic calculations, course planning, estimates, export and calendar workflows pass regression testing.
- [ ] Desktop, iPhone Safari and Android Chrome; keyboard and screen-reader checks.
- [ ] Inspect network requests, dependency integrity and licenses; review actual provider data practices.
- [ ] Review privacy notice, terms and data-handling procedures; document release sign-off.

Record the version, date, environment, expected result, observed result and pass/fail outcome for each test. Never include real student information or secret tokens in public reports.

## Release gate

Maintain routine development on main. Keep unverified sensitive features gated; before expanding invitations, complete acceptance checks and owner approval. Production deployment requires a separate hosting update unless automation is configured. Preserve a private rollback copy of the stable release.
