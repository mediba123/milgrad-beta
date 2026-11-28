# Architecture overview

MilGrad is a browser-based planning application using a hosted authentication and database service. This diagram represents the intended application structure, not an independently verified production network audit.

```mermaid
flowchart LR
    U[Student browser] --> H[Namecheap static hosting]
    H --> F[HTML / CSS / JavaScript]
    U --> A[Supabase Auth]
    U --> D[Supabase API]
    A --> M[SMTP email provider]
    D --> R[Row-level security policies]
    R --> P[(Account-linked planning records)]
    G[GitHub source repository] -. manual release .-> H
```

| Layer | Responsibility |
| --- | --- |
| Browser UI | Stage-aware guidance, planning tools, profile settings, local exports. |
| Auth | Account identity, verification, sessions and recovery. |
| Database | Account-linked planning data, revision and update metadata. |
| Authorization | Database row-level policies configured to restrict plans to owners; live enforcement testing pending. |
| Email | Transactional verification and recovery messages. |
| Source control | GitHub branches, changes and review history. |
| Deployment | Namecheap hosting; staging and production managed separately. |

## Source layout

Production V7 uses `index.html` and `config.js`. V7.1 adds `privacy.html` and `vendor/supabase.min.js`. Portfolio documentation lives in Markdown files and `docs/`.

## Data boundaries

Only browser-safe public configuration belongs in the frontend. Privileged keys and credentials must remain private. The current staging setup shares backend infrastructure with production and is not a fully isolated test environment. Use fictional test accounts and data, and verify authorization separately from the interface.
