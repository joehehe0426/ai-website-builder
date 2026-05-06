# Task Breakdown

## Phase 1: Foundation (Week 1)
*Dependencies: None*

| # | Task | Description | Est. Effort | Dependencies |
|---|---|---|---|---|
| 1 | Project scaffolding | Next.js 15 init, TypeScript, ESLint, shadcn/ui, Tailwind v4 | 4h | None |
| 2 | Database schema + Supabase | Create all 9 tables, RLS policies, storage buckets | 6h | #1 |
| 3 | Authentication (NextAuth.js) | Email/password + Google/GitHub OAuth, session management | 8h | #2 |
| 4 | Zustand stores setup | All 6 stores with TypeScript types | 4h | #1 |
| 5 | API utilities + error handling | Zod validation, error response format, API client | 4h | #1 |

## Phase 2: Dashboard (Week 2)
*Dependencies: Phase 1 complete*

| # | Task | Description | Est. Effort | Dependencies |
|---|---|---|---|---|
| 6 | Dashboard layout + navigation | Sidebar, project grid, empty state | 6h | #3, #4 |
| 7 | Projects CRUD (API + UI) | Full project lifecycle (create, read, update, delete) | 8h | #5, #6 |
| 8 | Landing page | Marketing site with all sections, responsive | 6h | #1 |

## Phase 3: AI Engine (Week 2-3)
*Dependencies: Phase 1 complete*

| # | Task | Description | Est. Effort | Dependencies |
|---|---|---|---|---|
| 9 | AI Engine - Prompt Builder | Prompt construction, context injection, token management | 8h | #5 |
| 10 | AI Engine - Full Page Generation | `/api/generate` endpoint, Claude API integration, response parsing | 12h | #9 |
| 11 | AI Engine - Section Generation | `/api/generate/section` endpoint, partial regeneration logic | 8h | #10 |
| 12 | Template Engine | Template selection, customization, `/api/templates` | 6h | #10 |
| 13 | Generation history + rollback | Version tracking, undo/redo, generation approval | 4h | #10 |

## Phase 4: Builder UI (Week 3-4)
*Dependencies: Phase 2 + Phase 3*

| # | Task | Description | Est. Effort | Dependencies |
|---|---|---|---|---|
| 14 | Builder canvas | Main builder UI with section list, drag-and-drop reordering | 10h | #6, #7 |
| 15 | AI prompt interface | Prompt input, mode selector, generation status | 8h | #10, #11 |
| 16 | Template browser | Template selection in builder, preview before apply | 6h | #12 |
| 17 | Device preview toggle | Desktop/tablet/mobile responsive preview | 4h | #14 |

## Phase 5: Preview + Deploy (Week 4)
*Dependencies: Phase 4*

| # | Task | Description | Est. Effort | Dependencies |
|---|---|---|---|---|
| 18 | Preview sandbox | iframe isolation, DOMPurify sanitization, postMessage IPC | 10h | #14 |
| 19 | Deployment engine | Vercel API integration, Cloudflare Tunnel setup, domain management | 12h | #18 |
| 20 | SSE build log streaming | Real-time log streaming during deployment | 4h | #19 |

## Phase 6: Polish + Launch (Week 5)
*Dependencies: Phase 5*

| # | Task | Description | Est. Effort | Dependencies |
|---|---|---|---|---|
| 21 | Settings + billing | User settings, API key management, subscription management | 8h | #3 |
| 22 | Testing + documentation | Integration tests, E2E tests, docs, security audit | 12h | All above |

## Dependency Graph

```
Phase 1: Foundation
  ├── #1 (Scaffolding) ───────────────────────────────────────────────┐
  ├── #2 (Database) ─── #3 (Auth) ──┐                                │
  └── #4 (Stores) ───── #5 (API Utils) ──┐                           │
                                          │                           │
Phase 2: Dashboard                       │                           │
  ├── #6 (Dashboard Layout) <── #3, #4   │                           │
  ├── #7 (Projects CRUD) <── #5, #6      │                           │
  └── #8 (Landing Page) <── #1           │                           │
                                          │                           │
Phase 3: AI Engine                       │                           │
  ├── #9 (Prompt Builder) <── #5         │                           │
  ├── #10 (Full Page Gen) <── #9         │                           │
  ├── #11 (Section Gen) <── #10          │                           │
  ├── #12 (Template Engine) <── #10      │                           │
  └── #13 (Gen History) <── #10          │                           │
                                          │                           │
Phase 4: Builder UI                      │                           │
  ├── #14 (Builder Canvas) <── #6, #7    │                           │
  ├── #15 (AI Prompt UI) <── #10, #11    │                           │
  ├── #16 (Template Browser) <── #12     │                           │
  └── #17 (Device Preview) <── #14       │                           │
                                          │                           │
Phase 5: Preview + Deploy                │                           │
  ├── #18 (Preview Sandbox) <── #14      │                           │
  ├── #19 (Deployment Engine) <── #18    │                           │
  └── #20 (Log Streaming) <── #19        │                           │
                                          │                           │
Phase 6: Polish + Launch                 │                           │
  ├── #21 (Settings) <── #3              │                           │
  └── #22 (Testing) <── ALL              ◄───────────────────────────┘
```

## Estimated Total Effort

| Phase | Hours |
|---|---|
| Phase 1: Foundation | 26h |
| Phase 2: Dashboard | 20h |
| Phase 3: AI Engine | 38h |
| Phase 4: Builder UI | 28h |
| Phase 5: Preview + Deploy | 26h |
| Phase 6: Polish + Launch | 20h |
| **Total** | **~158h** |

## Critical Path

The critical path through the dependency graph is:
```
#1 → #5 → #9 → #10 → #11 → #14 → #15 → #18 → #19 → #20 → #22
```
(~144h estimated)

Tasks **#3 (Auth)** and **#2 (Database)** are on the critical path to Dashboard but can be parallelized with AI Engine work if needed.
