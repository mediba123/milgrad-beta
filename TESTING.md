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
