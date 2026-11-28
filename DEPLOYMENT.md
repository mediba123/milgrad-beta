# V7.1 deployment and verification

**Release candidate only. Do not merge or upload to production until all release gates pass.**

## 1. Establish an isolated test environment

Create a separate Supabase project for testing. The existing Namecheap /v71-test/ folder is not isolated if it shares the live database or browser origin. Prefer a staging subdomain, separate Supabase credentials and fictional accounts. Confirm HTTPS and configure exact staging authentication redirect URLs, email delivery and the student_plans schema with owner-only RLS and ON DELETE CASCADE.

## 2. Install policy backend

Review the draft policy texts and confirm operator/contact, retention and legal requirements. Run supabase/migrations/202611270001_policy_acceptance.sql in the test project's SQL Editor. Verify the acceptance table, trigger and RPC permissions. Do not enable the Before User Created hook on production while the V7 signup interface is live.

In the staging config.js, set enablePolicyBackend: true after the migration succeeds. Configure the Before User Created hook using public.milgrad_before_user_created in staging. Test signup with missing/false attestations and current policy version, and verify valid signup records a server timestamp. Test existing-user acknowledgment and read isolation.

## 3. Deletion

Deploy supabase/functions/delete-account/index.ts to the isolated test project as delete-account. Keep privileged credentials exclusively in server-side environment secrets. Set MILGRAD_ALLOWED_ORIGINS to the exact staging origin and MILGRAD_ENABLE_DELETION to true only in the isolated environment. Confirm gateway authentication configuration is compatible with project signing keys; the function separately verifies the bearer token with Auth. Set enableAccountDeletion: true in staging config.js only after deployment. Test wrong password, incorrect confirmation, invalid token, wrong origin, disabled flag, cross-account attempts, then successful deletion of a disposable fictional account. Verify the Auth user, plan and acceptance rows are gone. Confirm old access tokens cannot read or recreate linked data. Never delete a real tester account for validation.

## 4. Static deployment

Upload index.html, terms.html, privacy.html, config.js (environment-specific), and vendor/supabase.min.js to the staging web root. Do not upload supabase/ migrations or functions to the public hosting root as deployment substitutes. Verify dependency licenses and notices before redistribution. Leave production unchanged.

## 5. Release gates

- [ ] Verify email confirmation, recovery, signup consent and existing-account acknowledgment.
- [ ] Verify cloud sync, two-account isolation, anonymous access denial and concurrent saves.
- [ ] Verify account deletion on disposable accounts only.
- [ ] Confirm browser compatibility and accessibility; test academic planning regressions.
- [ ] Approve privacy and terms text and verify provider data practices and retention.
- [ ] Verify third-party dependency integrity, security and licenses.
- [ ] Back up production; plan rollback and coordinate signup-hook activation with frontend cutover.
- [ ] Owner approves merge and production deployment.

Initial static checks: four inline JavaScript blocks parsed successfully and nine newly introduced element IDs were checked for uniqueness. No browser or live backend tests were performed in this change. 
