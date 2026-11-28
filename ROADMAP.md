# Product roadmap

MilGrad is maintained as a single continuously improving beta product. Record routine enhancements by date; retain historical release labels for traceability. Priorities evolve with feedback, and no delivery dates are promised.

| Area | Focus | Status |
| --- | --- | --- |
| Student planning | Multi-session planner, academic deadlines, custom requirements, course editing, grade/GPA scenarios, CSV and calendar exports; public graduation pathway, affordability, advisor agenda and GPA recovery tools; plan-aware next actions, two-degree comparison, temporary calendar export and return-to-study checklists | Implemented in main; deployment and verification pending |
| University discovery | Search, shortlist and official resources for 13 institutions; public five-school starter research filter and quote comparison | 21 selected bachelor’s program references, eight source-linked tuition/transfer policy research summaries and three-school evidence-based comparison in main; broader catalog and browser verification remain open |
| Transfer guidance | Sophia, CLEP and DSST candidates, transcript evaluation, duplicate review and savings scenarios | Expanded in main; modeled transfer pathway respects entered remaining institutional minimum and transfer cap; public searchable eight-record UMGC starter index; more verified mappings planned |
| Degree requirements | Four UMGC program references, saved catalog year, personal requirements, reviewed prerequisite-aware recommendations | Implemented in main; expand verified institutional and historical catalog coverage |
| Beginner education discovery | Nine-stage student journey, 20-record six-branch occupation starter search, six civilian career examples, weighted career discovery, four-question entry guide, obstacle-aware readiness roadmap and downloadable action checklist, personalized admissions navigator, commissioning counseling preparation, 42-term glossary, duty-station directory, transfer worksheet, workload, PCS continuity, first-semester checklist, civilian transition, credential discovery and branch advancement guidance | Implemented in main; browser verification and expanded coverage pending |
| Education benefits | Affiliation-based official benefit resources, funding gap calculator, TA walkthrough, spouse education pathways, scholarship tracker and eight-resource opportunity center | Implemented in main; expand branch-specific guidance |
| Trust and account lifecycle | Policy approval, signup hook, retention and tested self-service deletion | Open |
| Search discovery | Page metadata, canonical URLs, structured data, breadcrumbs, internal links, sitemap and crawler rules | Source checks passed; Namecheap deployment, live redirects, indexing and webmaster verification pending |
| Release readiness | Public fictional beta scenarios, private feedback preparation, browser accessibility, live authentication, account isolation and cloud-save verification | Open |
| Feedback administration | Private submissions, admin inbox, responses, aggregate feedback status counts | Backend and UI implemented; staging role checks passed, inbox search/filter added; browser verification, production activation and owner admin designation pending |
| Installable app | Online-only manifest, icon, installation guidance | Implemented in source; actual browser installation pending |
| Future exploration | Secure transcript workflows, broader institutional data, advanced planning and privacy-conscious platform metrics | Planned; requires privacy and infrastructure decisions |

## Student journey and priorities

1. Arrive at duty station or establish study schedule.
2. Find education counselor.
3. Discover career and degree options.
4. Understand education benefits.
5. Choose a university.
6. Evaluate transfer credits.
7. Build an academic plan.
8. Complete courses.
9. Graduate.

Career discovery and readiness are the immediate priorities. The current matching uses self-selected work areas, interests and goals; 20 selected occupation references cover all six branches, including title-only Space Force records, but the full MOS/AFSC/rating crosswalk remains an external official research link. Prioritize production and security acceptance before wider invitations; continue expanding verified school coverage and occupation codes after that. The admissions navigator and user-entered school fit review are implemented in main but not production verified. Do not treat source implementation as production verification; broaden invitations only after documented release acceptance.

## Principles

- Maintain one product identity and a dated changelog rather than renaming the application for every update.
- Keep core planning free, useful to beginners, and as browser-based as practical.
- Use Supabase for authentication and existing cloud storage; avoid unnecessary infrastructure expansion.
- Distinguish confirmed credits from estimates; verify program details against official sources.
- Avoid invasive tracking and unnecessary personal data collection.
- Keep sensitive features behind release gates until verified.
- Keep beta data fictional or non-sensitive until live security checks are complete.
