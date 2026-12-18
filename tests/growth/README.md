# Calculator and acquisition checks

Run `python tests/growth/browser.py` with Playwright and Chromium installed. Set CHROMIUM_PATH for a custom executable. The test intercepts requests, simulates signup and storage, and checks the pending transfer estimate and existing plan guard. Run `node tests/growth/metrics.mjs` with @electric-sql/pglite installed to test the aggregation in a disposable database.

For staging, apply metrics.sql before testing optional counters. Run weekly.sql as owner for the previous two complete Pacific weeks. Counts represent opted-in events grouped by the first consenting page in a tab. Signup responses do not establish email confirmation. Keep tests and SQL out of public hosting. Verify real confirmation redirects in staging and return to the original tab to finish importing within one hour. Existing plans are never automatically replaced.
