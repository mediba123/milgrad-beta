# Product roadmap

MilGrad is maintained as a single continuously improving beta product. Record routine enhancements by date; retain historical release labels for traceability. Priorities evolve with feedback, and no delivery dates are promised.

| Area | Focus | Status |
| --- | --- | --- |
| Student planning | Multi-session planner, academic deadlines, custom requirements, course editing, grade/GPA scenarios, CSV and calendar exports | Implemented in main; deployment and verification pending |
| University discovery | Search, shortlist and official resources for 13 institutions | Implemented in main; expand coverage |
| Transfer guidance | Official source directory, advisor draft, course filtering | Implemented in main; more verified program mappings planned |
| Degree requirements | Expand catalog-year-specific templates and prerequisite guidance | Planned |
| Education benefits | Affiliation-based official benefit resources, aid discovery and funding gap calculator | Implemented in main; expand branch-specific guidance |
| Trust and account lifecycle | Policy approval, signup hook, retention and tested self-service deletion | Open |
| Release readiness | Browser accessibility, live authentication, account isolation and cloud-save verification | Open |
| Feedback administration | Private feedback form, submission history, scoped admin inbox and status filtering | Integrated in main; activation gated, admin designation pending |
| Future exploration | Installable app, secure transcript workflows, intelligent guidance | Planned; requires separate privacy and infrastructure decisions |

## Principles

- Maintain one product identity and a dated changelog rather than renaming the application for every update.
- Keep core planning free, useful to beginners, and as browser-based as practical.
- Use Supabase for authentication and existing cloud storage; avoid unnecessary infrastructure expansion.
- Distinguish confirmed credits from estimates; verify program details against official sources.
- Avoid invasive tracking and unnecessary personal data collection.
- Keep sensitive features behind release gates until verified.
- Keep beta data fictional or non-sensitive until live security checks are complete.
