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

Keep V7.1 in its development branch until acceptance checks and owner approval are complete. Production deployment requires a separate hosting update unless automation is configured. Preserve a private rollback copy of the stable release.
