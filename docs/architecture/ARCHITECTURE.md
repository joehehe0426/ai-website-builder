# AI Website Builder Architecture

## Overview

The AI Website Builder is a Next.js 15 application that enables users to generate, preview, and deploy websites using natural language prompts powered by Large Language Models (Claude API / GPT-4).

```
User Browser (Next.js 15 + Tailwind v4 + shadcn/ui)
        |
        v
   API Routes (Next.js App Router)
        |
        v
  AI Engine Layer
  ├── Prompt-to-Code Generator
  ├── Template Engine
  └── Section Iteration Engine
        |
        v
   Claude API / GPT-4
        |
        v
   Supabase (PostgreSQL + Storage)
        |
        v
   Vercel (Production) / Cloudflare Tunnel (Preview)
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5.x |
| Styling | Tailwind CSS v4 + shadcn/ui |
| State | Zustand |
| AI | Claude API (@anthropic-ai/sdk) + OpenAI (GPT-4) |
| Database | Supabase (PostgreSQL) |
| Auth | NextAuth.js |
| Deployment | Vercel (production) |
| Preview | Cloudflare Tunnel (staging/preview) |
| Animations | framer-motion |
| Icons | lucide-react |
| Validation | zod |

## Three AI Generation Modes

### 1. Full Page Generation (`/api/generate`)
- User provides a natural language description
- AI generates the complete page structure, layout, and styling
- Output: Full Next.js component with Tailwind styling
- Best for: Initial page creation from scratch

### 2. Section Generation (`/api/generate/section`)
- User selects a section to replace or extend
- AI generates only the targeted section while preserving surrounding content
- Output: Isolated section component
- Best for: Iterative refinement of existing pages

### 3. Template-Based Generation
- User selects from curated templates
- AI customizes the template based on user input
- Output: Modified template with user-specific content
- Best for: Quick starts with proven patterns

## Multi-Layer Architecture

### Layer 1: Presentation Layer (Next.js Frontend)
```
pages/
  landing/       -- Marketing site, feature showcase
  dashboard/     -- User dashboard, project management
  builder/       -- AI-powered website builder (core)
  preview/       -- Preview sandbox (isolated iframe)
  deployments/   -- Deployment management
  settings/      -- User settings and billing
  auth/          -- Authentication pages
```

### Layer 2: API Routes
```
/api/auth/*          -- NextAuth authentication
/api/projects/*      -- CRUD for user projects
/api/generate        -- AI page generation
/api/generate/section -- AI section generation
/api/templates/*     -- Template management
/api/deployments/*   -- Deployment orchestration
/api/preview/*       -- Preview sandbox management
/api/health          -- Health check endpoint
```

### Layer 3: AI Engine Layer
- **Prompt Builder**: Constructs optimized prompts from user input + context
- **Code Generator**: Transforms AI responses into valid React/Next.js components
- **Template Engine**: Manages template selection and customization
- **Section Iteration Engine**: Handles partial page regeneration

### Layer 4: External APIs
- **Claude API / GPT-4**: Core AI generation
- **Supabase**: Data persistence and file storage

## Preview Sandbox Isolation

The preview environment uses a multi-layered security approach:

```
┌─────────────────────────────────────┐
│  Parent Window (Builder UI)         │
│  ┌───────────────────────────────┐  │
│  │ iframe (sandbox attribute)    │  │
│  │  - allow-scripts only         │  │
│  │  - no allow-same-origin       │  │
│  │  - no allow-popups            │  │
│  │                               │  │
│  │ Generated HTML/React rendered │  │
│  │ DOMPurify sanitized           │  │
│  └───────────────────────────────┘  │
│  postMessage IPC for resizing       │
└─────────────────────────────────────┘
```

- `sandbox="allow-scripts"` on all preview iframes
- DOMPurify sanitization of all AI-generated HTML
- postMessage-based communication (no direct DOM access)
- CSP headers restrict preview endpoint capabilities

## Two-Path Deployment

### Path 1: Vercel (Production)
```
Git Push (main branch)
  → GitHub Actions CI/CD
  → Build & Test
  → Deploy to Vercel Production
  → Create GitHub Release with tag
```

### Path 2: Cloudflare Tunnel (Preview/Staging)
```
PR Created / Updated
  → GitHub Actions
  → Build & Deploy to Vercel Preview
  → Cloudflare Tunnel assigns *.preview subdomain
  → Comment on PR with preview URL
```

## Data Flow: AI Generation Request

```
1. User types prompt in Builder UI
2. Zustand store captures prompt + current page state
3. POST /api/generate with prompt + context
4. API route validates with zod schema
5. AI Engine Layer constructs enhanced prompt
6. Claude API / GPT-4 generates response
7. Response is parsed and validated
8. DOMPurify sanitizes any HTML
9. Preview iframe receives generated content
10. User iterates via Section Generation mode
11. On approval, content is saved to Supabase
```

## Security Architecture

- **Authentication**: NextAuth.js with session management
- **Authorization**: RLS policies in Supabase
- **Input Validation**: Zod schemas on all API endpoints
- **Output Sanitization**: DOMPurify on AI-generated HTML
- **Iframe Isolation**: Sandbox attributes + CSP headers
- **Rate Limiting**: API rate limiting on generate endpoints
- **Secrets Management**: Environment variables via Vercel
