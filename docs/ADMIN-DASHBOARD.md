# Administrator dashboard — staging candidate

This change is a read-only operations view, not new visitor tracking. It uses the existing milgrad_admins membership list; no accounts are automatically granted admin rights. Membership also confers existing feedback administration rights, so designate only a trusted project owner after approval. The page is not an access control boundary: the RPC enforces membership and a valid session server-side. No client service-role key, private academic records, email addresses, feedback contents, IP addresses, cookies for analytics, session replay or page-view events are added.

## Staging setup
1. Review and run supabase/admin-dashboard.sql in staging if not already installed. Confirm the milgrad_internal schema is not exposed in Data API settings.
2. Deploy admin-dashboard.html and admin-dashboard.js alongside the existing staging config.js and vendor library, using the isolated staging origin. Sign in on that origin.
3. Privately designate a fictional staging account as admin through the SQL editor, using its verified UUID in milgrad_admins; never put it in source control. Test normal account denial, anonymous denial, revoked membership, expired/revoked session and cross-account sign-out. Remove the test membership when finished.
4. Compare every count to direct aggregate SQL. Test on mobile, including backgrounding, session expiry, refresh, offline/errors and accessibility.
5. Only after approval: apply reviewed SQL to production, designate the specific verified owner account, merge and deploy on Namecheap. Open /admin-dashboard.html from the same origin where you signed in. The production account and staging account are separate.

## Reporting scope
Counts are based on non-deleted, non-anonymous Auth accounts and saved plan records; test accounts may be included. Recent sign-ins are not active-user or visitor counts. Stored feedback totals do not include manual feedback. The existing feedback feature flag stays unchanged. Registration trends are UTC. No fake numbers are displayed when unavailable. Hosting traffic, page views, feature usage and signup failures require separate sources and privacy review; use Namecheap traffic reports and Supabase Auth logs for investigation without adding tracking. No production activation is part of this candidate.
