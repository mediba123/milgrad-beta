# MilGrad

**Serve. Study. Succeed.**

Independent education planning software built around military life.

**Status:** Controlled beta · V7.1 merged · V7.2 planning update committed; hosting verification pending

[Visit MilGrad](https://mymilgrad.com/) · [Development history](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Testing](TESTING.md) · [Security](SECURITY.md) · [Architecture](docs/ARCHITECTURE.md)

## Why MilGrad exists

Military-connected students often coordinate school requirements, transfer credits, education benefits, work and changing schedules across separate systems. MilGrad brings these planning activities into one student-centered workspace, whether a learner is exploring college, returning after a break or already enrolled.

The project is free during beta. It is an independent initiative, not an official Army, Department of Defense or university system.

## Features

| Capability | Description |
| --- | --- |
| Education guide | Stage-aware guidance for exploring, preparing, enrolling and progressing. |
| Degree tracker | Organize credit totals, requirements and course progress. |
| Courses and transfers | Record confirmed and potential credits separately. |
| SmartPath | Compare estimated faster, lower-cost and balanced planning scenarios. |
| School exploration | Initial school comparisons and limited curated degree-template coverage. |
| Academic planner | Plan coursework, deadlines and study time. |
| Education funding | Organize estimates and benefit-related tasks. |
| Account management | Sign in, manage profile details, request email changes and update passwords. |
| Export and feedback | Generate planning reports and share feedback manually. |

Academic recommendations and funding estimates are planning aids, not official determinations. Confirm them with the applicable school and education office.

## Technical overview

- Frontend: responsive HTML, CSS and JavaScript.
- Backend: Supabase Auth and PostgreSQL with configured row-level security policies. Live isolation verification is pending.
- Hosting: Namecheap; GitHub for source control and release history.
- Authentication: email verification and recovery; live acceptance testing is in progress.
- V7.1 candidate: locally served Supabase JS, age-screening UI, draft beta privacy notice and improved authentication error handling.

See [architecture](docs/ARCHITECTURE.md) for a system diagram.

## Development approach

This is an iterative, AI-assisted software project. The project owner defines product direction, evaluates implementation, manages hosting and release workflows, and gathers usability feedback. AI coding assistance is used in development and documentation. Features are refined through prototype testing, feedback and staged releases.

## Release status

V7.1 was merged into main ([pull request #1](https://github.com/mediba123/milgrad-beta/pull/1)). V7.2 adds client-side requirement, graduation timeline, affordability and workload comparisons. Namecheap deployment and live verification remain pending. Feedback administration is being developed separately; it is not enabled on the main website.

Use fictional or non-sensitive academic data during testing. The privacy notice and security controls remain under review. Do not submit transcripts, government identifiers or operational details. This project makes no claim of legal compliance certification or a completed security audit.

For bugs and ideas, use GitHub Issues with fictional reproduction details only. See [SECURITY.md](SECURITY.md) for sensitive reports. Public source access does not itself grant an open-source license; third-party components retain their own applicable licenses.
