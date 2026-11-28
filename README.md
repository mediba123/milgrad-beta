# MilGrad

**Serve. Study. Succeed.**

Independent education planning software built around military life.

**Development status:** Beta · continuously improved · latest source update November 27, 2026; hosting verification pending

[Visit MilGrad](https://mymilgrad.com/) · [Development history](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Testing](TESTING.md) · [Security](SECURITY.md) · [Architecture](docs/ARCHITECTURE.md)

## Why MilGrad exists

Military-connected students often coordinate school requirements, transfer credits, education benefits, work and changing schedules across separate systems. MilGrad brings these planning activities into one student-centered workspace, whether a learner is exploring college, returning after a break or already enrolled.

The project is free during beta. It is an independent initiative, not an official Army, Department of Defense or university system.

## Features

| Capability | Description |
| --- | --- |
| Education guide | Stage-aware guidance for exploring, preparing, enrolling and progressing. |
| Degree tracker | Organize credit totals, requirements and course progress. |
| Courses and transfers | Search, edit and export tracked courses; track custom degree requirements, distinguish confirmed and potential credits, and prepare advisor requests. |
| SmartPath | Compare planning scenarios, reviewed course shortlists, prerequisite signals, potential transfer savings and graduation timelines. |
| School exploration | Search and shortlist 13 universities; review four UMGC program references and selected Sophia, CLEP and DSST mappings. |
| Academic planner | Plan multiple academic sessions, personal deadlines, study workload, grade and GPA scenarios, and personalized academic actions. |
| Education funding | Compare affordability, explore official military education benefits and calculate funding gaps with user-confirmed aid. |
| Account management | Sign in, manage profile details, request email changes and update passwords. |
| Export and feedback | Generate planning reports, private JSON archives and manual feedback. Stored feedback responses remain gated. |

Academic recommendations and funding estimates are planning aids, not official determinations. Confirm them with the applicable school and education office.

## Technical overview

- Frontend: responsive HTML, CSS and JavaScript.
- Backend: Supabase Auth and PostgreSQL with configured row-level security policies. Live isolation verification is pending.
- Hosting: Namecheap; GitHub for source control and release history.
- Authentication: email verification and recovery; live acceptance testing is in progress.
- Current beta: locally served Supabase JS, age-screening UI, draft beta privacy notice and improved authentication error handling.

See [architecture](docs/ARCHITECTURE.md) for a system diagram.

## Development approach

This is an iterative, AI-assisted software project. The project owner defines product direction, evaluates implementation, manages hosting and release workflows, and gathers usability feedback. AI coding assistance is used in development and documentation. Features are refined through prototype testing, feedback and staged releases.

## Release status

MilGrad is the permanent public product name. Beta describes its current development status, not its brand. The application is continuously maintained on `main`. Routine updates are recorded by date in [CHANGELOG.md](CHANGELOG.md), not given new marketing version numbers. Historical versions remain part of the development record. Larger releases may be named separately at the owner's discretion. Namecheap deployment and live verification of the latest code remain pending. Feedback administration, responses and aggregate feedback counts are integrated in the source but remain disabled in production configuration pending privacy review and administrator designation. The home-screen manifest is online-only; installation support and end-to-end browser behavior remain unverified.

Use fictional or non-sensitive academic data during testing. The privacy notice and security controls remain under review. Do not submit transcripts, government identifiers or operational details. This project makes no claim of legal compliance certification or a completed security audit.

For bugs and ideas, use GitHub Issues with fictional reproduction details only. See [SECURITY.md](SECURITY.md) for sensitive reports. Public source access does not itself grant an open-source license; third-party components retain their own applicable licenses.
