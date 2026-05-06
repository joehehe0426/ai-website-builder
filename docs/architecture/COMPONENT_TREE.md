# Component Tree

## Overview

Full component hierarchy following Next.js 15 App Router conventions. Server Components are the default; Client Components are explicitly marked with `"use client"`.

## Landing Page (`/`)

```
app/
  page.tsx                              -- SERVER: Landing page shell
  layout.tsx                            -- SERVER: Root layout (fonts, metadata)
  globals.css                           -- Global Tailwind imports

components/
  landing/
    HeroSection.tsx                     -- CLIENT: Hero with animated headline (framer-motion)
    FeaturesSection.tsx                 -- SERVER: Feature grid (no interactivity)
    HowItWorksSection.tsx               -- SERVER: Step-by-step guide
    PricingSection.tsx                  -- CLIENT: Pricing cards with toggle (monthly/yearly)
    CTASection.tsx                      -- SERVER: Call to action
    Footer.tsx                          -- SERVER: Site footer
    Navigation.tsx                      -- CLIENT: Sticky nav with scroll effects
    TestimonialsCarousel.tsx            -- CLIENT: Auto-rotating testimonials
```

## Dashboard (`/dashboard`)

```
app/
  dashboard/
    layout.tsx                          -- SERVER: Dashboard layout (sidebar nav)
    page.tsx                            -- SERVER: Dashboard home / project grid

components/
  dashboard/
    Sidebar.tsx                         -- CLIENT: Collapsible sidebar (shadcn)
    ProjectCard.tsx                     -- CLIENT: Project thumbnail + actions
    ProjectGrid.tsx                     -- SERVER: Grid layout of projects
    CreateProjectDialog.tsx             -- CLIENT: New project creation modal
    EmptyState.tsx                      -- SERVER: No projects yet state
    UsageStats.tsx                      -- SERVER: AI generation quota display
```

## Builder (`/builder/[projectId]`)

```
app/
  builder/
    [projectId]/
      layout.tsx                        -- SERVER: Builder layout shell
      page.tsx                          -- SERVER: Builder main page

components/
  builder/
    BuilderCanvas.tsx                   -- CLIENT: Main canvas area (Zustand-connected)
    PromptInput.tsx                     -- CLIENT: AI prompt input with autosuggest
    GenerationModeSelector.tsx          -- CLIENT: Toggle between 3 generation modes
    SectionList.tsx                     -- CLIENT: Draggable section list
    SectionItem.tsx                     -- CLIENT: Individual section with actions
    AIGenerationPanel.tsx              -- CLIENT: Generation controls + history
    GenerationHistory.tsx              -- CLIENT: Previous generation versions
    UndoRedoToolbar.tsx                -- CLIENT: Undo/redo controls
    DevicePreviewToggle.tsx            -- CLIENT: Desktop/tablet/mobile toggle
    PublishButton.tsx                  -- CLIENT: Save and deploy actions

  shadcn/ (primitives used in builder)
    Button.tsx                          -- shadcn Button
    Input.tsx                           -- shadcn Input
    Dialog.tsx                          -- shadcn Dialog
    DropdownMenu.tsx                    -- shadcn DropdownMenu
    Tooltip.tsx                         -- shadcn Tooltip
    Tabs.tsx                            -- shadcn Tabs
    Select.tsx                          -- shadcn Select
    ScrollArea.tsx                      -- shadcn ScrollArea
```

## Preview (`/preview/[projectId]`)

```
app/
  preview/
    [projectId]/
      page.tsx                          -- SERVER: Preview shell with sandbox headers

components/
  preview/
    PreviewFrame.tsx                    -- CLIENT: Sandboxed iframe + postMessage
    PreviewToolbar.tsx                  -- CLIENT: Preview controls (zoom, devices, refresh)
    PreviewLoading.tsx                  -- SERVER: Loading skeleton
    PreviewError.tsx                    -- CLIENT: Error boundary fallback
    DOMPurifySanitizer.ts              -- CLIENT: HTML sanitization wrapper
```

## Deployments (`/deployments`)

```
app/
  deployments/
    layout.tsx                          -- SERVER: Deployments layout
    page.tsx                            -- SERVER: Deployments list

components/
  deployments/
    DeploymentList.tsx                  -- CLIENT: List of deployments with status
    DeploymentCard.tsx                  -- CLIENT: Single deployment details
    DeploymentStatus.tsx               -- CLIENT: Status badge with animation
    DeploymentLogs.tsx                 -- CLIENT: Live build logs (SSE stream)
    DeployButton.tsx                   -- CLIENT: Trigger deployment
    DeploymentDomains.tsx              -- CLIENT: Custom domain management
```

## Settings (`/settings`)

```
app/
  settings/
    layout.tsx                          -- SERVER: Settings layout with tabs
    page.tsx                            -- SERVER: General settings

components/
  settings/
    ProfileForm.tsx                    -- CLIENT: Name, email, avatar
    ApiKeysManager.tsx                 -- CLIENT: API key management
    BillingSettings.tsx                -- CLIENT: Subscription and billing
    NotificationPreferences.tsx        -- CLIENT: Notification toggles
    DangerZone.tsx                     -- CLIENT: Account deletion
```

## Auth (`/auth`)

```
app/
  auth/
    login/
      page.tsx                          -- CLIENT: Login page
    register/
      page.tsx                          -- CLIENT: Registration page
    callback/
      route.ts                          -- SERVER: NextAuth callback handler

components/
  auth/
    LoginForm.tsx                      -- CLIENT: Email/password + OAuth buttons
    RegisterForm.tsx                   -- CLIENT: Registration form
    OAuthButtons.tsx                   -- CLIENT: Google/GitHub OAuth
    AuthGuard.tsx                      -- CLIENT: Protected route wrapper
    SessionProvider.tsx                -- CLIENT: NextAuth session context
```

## Data Flow Architecture

### State Management (Zustand Stores)

```
stores/
  useProjectStore.ts                   -- Current project, sections, metadata
  useBuilderStore.ts                   -- Canvas state, selected section, undo/redo
  useGenerationStore.ts                -- AI generation state, history, loading
  usePreviewStore.ts                   -- Preview mode, device, zoom level
  useDeploymentStore.ts                -- Deployment status, logs, domains
  useUIStore.ts                        -- Sidebar, modals, toasts, theme
```

### Data Flow Diagram

```
User Action
    │
    ▼
Client Component (e.g., PromptInput.tsx)
    │
    ├──> Zustand Store (useGenerationStore)
    │         │
    │         ▼
    │    API Call (fetch /api/generate)
    │
    ▼
Server Action / API Route
    │
    ├──> Zod Validation
    ├──> AI Engine Processing
    ├──> Supabase Persistence
    │
    ▼
Response → Store Update → UI Re-render
    │
    ▼
Preview Frame Update (postMessage)
```

### Server/Client Split Rationale

| Component Type | When to Use |
|---|---|
| **Server Component** | Static content, SEO pages, data fetching without interactivity |
| **Client Component** | Forms, real-time updates, animations, user interactions, state |
| **Shared Utility** | Types, validation schemas, API client, helpers |
