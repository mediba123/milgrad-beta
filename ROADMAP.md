# Product roadmap

MilGrad is maintained as a single continuously improving beta product. Record routine enhancements by date; retain historical release labels for traceability. Priorities evolve with feedback, and no delivery dates are promised.

| Area | Focus | Status |
| --- | --- | --- |
| Student planning | Multi-session planner, academic deadlines, custom requirements, course editing, grade/GPA scenarios, CSV and calendar exports | Implemented in main; deployment and verification pending |
| University discovery | Search, shortlist and official resources for 13 institutions; public five-school starter research filter and quote comparison | Implemented in main; expand verified degree-level coverage |
| Transfer guidance | Sophia, CLEP and DSST candidates, transcript evaluation, duplicate review and savings scenarios | Expanded in main; more verified mappings planned |
| Degree requirements | Four UMGC program references, saved catalog year, personal requirements, reviewed prerequisite-aware recommendations | Implemented in main; expand verified institutional and historical catalog coverage |
| Beginner education discovery | Public readiness roadmap, career interests, admissions, commissioning, glossary, duty-station directory, transfer worksheet, study workload and PCS continuity | Implemented in main; browser verification and expanded coverage pending |
| Education benefits | Affiliation-based official benefit resources, funding gap calculator, TA walkthrough, spouse education pathways and scholarship tracker | Implemented in main; expand branch-specific guidance |
| Trust and account lifecycle | Policy approval, signup hook, retention and tested self-service deletion | Open |
| Release readiness | Browser accessibility, live authentication, account isolation and cloud-save verification | Open |
| Feedback administration | Private submissions, admin inbox, responses, aggregate feedback status counts | Backend and UI implemented; activation gated, admin designation pending |
| Installable app | Online-only manifest, icon, installation guidance | Implemented in source; actual browser installation pending |
| Future exploration | Secure transcript workflows, broader institutional data, advanced planning and privacy-conscious platform metrics | Planned; requires privacy and infrastructure decisions |

## Principles

- Maintain one product identity and a dated changelog rather than renaming the application for every update.
- Keep core planning free, useful to beginners, and as browser-based as practical.
- Use Supabase for authentication and existing cloud storage; avoid unnecessary infrastructure expansion.
- Distinguish confirmed credits from estimates; verify program details against official sources.
- Avoid invasive tracking and unnecessary personal data collection.
- Keep sensitive features behind release gates until verified.
- Keep beta data fictional or non-sensitive until live security checks are complete.
