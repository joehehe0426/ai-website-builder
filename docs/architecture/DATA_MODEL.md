# Data Model

## Overview

PostgreSQL database managed via Supabase. All tables use UUID primary keys and include `created_at`/`updated_at` timestamps. Row-Level Security (RLS) is enabled on all tables.

## Entity Relationship Diagram

```
users ──< projects ──< sections
 │                    │
 │                    └──< generations
 │                    │
 │                    └──< deployments ──< deployment_logs
 │
 └──< templates ──< template_sections
 │
 └──< subscriptions
 │
 └──< api_keys
```

## Tables

### users

Extends Supabase auth.users with application-specific fields.

```sql
CREATE TABLE users (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email             TEXT UNIQUE NOT NULL,
  name              TEXT,
  avatar_url        TEXT,
  role              TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  plan              TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'enterprise')),
  generation_quota  INTEGER NOT NULL DEFAULT 50,
  generation_used   INTEGER NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Triggers
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY users_select_own ON users FOR SELECT USING (id = auth.uid());
CREATE POLICY users_update_own ON users FOR UPDATE USING (id = auth.uid());
```

**TypeScript Type:**
```typescript
interface User {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  role: 'user' | 'admin';
  plan: 'free' | 'pro' | 'enterprise';
  generation_quota: number;
  generation_used: number;
  created_at: string;
  updated_at: string;
}
```

### projects

Core entity representing a user's website project.

```sql
CREATE TABLE projects (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  description   TEXT,
  thumbnail_url TEXT,
  style         TEXT DEFAULT 'modern' CHECK (style IN ('modern', 'minimal', 'bold', 'elegant', 'playful')),
  tone          TEXT DEFAULT 'professional' CHECK (tone IN ('professional', 'casual', 'luxury', 'technical')),
  published     BOOLEAN NOT NULL DEFAULT false,
  published_url TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_updated_at ON projects(updated_at DESC);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY projects_select_own ON projects FOR SELECT USING (user_id = auth.uid());
CREATE POLICY projects_insert_own ON projects FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY projects_update_own ON projects FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY projects_delete_own ON projects FOR DELETE USING (user_id = auth.uid());
```

**TypeScript Type:**
```typescript
interface Project {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  thumbnail_url: string | null;
  style: 'modern' | 'minimal' | 'bold' | 'elegant' | 'playful';
  tone: 'professional' | 'casual' | 'luxury' | 'technical';
  published: boolean;
  published_url: string | null;
  created_at: string;
  updated_at: string;
}
```

### sections

Individual sections within a project. Ordered by `order` column.

```sql
CREATE TABLE sections (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  type        TEXT NOT NULL CHECK (type IN ('hero', 'features', 'pricing', 'cta', 'footer', 'testimonials', 'faq', 'contact', 'about', 'custom')),
  content     TEXT NOT NULL,        -- Sanitized HTML/JSX content
  styles      JSONB DEFAULT '{}',   -- Per-section style overrides
  order       INTEGER NOT NULL DEFAULT 0,
  visible     BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_sections_project_id ON sections(project_id);
CREATE INDEX idx_sections_order ON sections(project_id, order);

ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY sections_select_via_project ON sections FOR SELECT
  USING (EXISTS (SELECT 1 FROM projects WHERE id = project_id AND user_id = auth.uid()));
CREATE POLICY sections_insert_via_project ON sections FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM projects WHERE id = project_id AND user_id = auth.uid()));
CREATE POLICY sections_update_via_project ON sections FOR UPDATE
  USING (EXISTS (SELECT 1 FROM projects WHERE id = project_id AND user_id = auth.uid()));
CREATE POLICY sections_delete_via_project ON sections FOR DELETE
  USING (EXISTS (SELECT 1 FROM projects WHERE id = project_id AND user_id = auth.uid()));
```

**TypeScript Type:**
```typescript
interface Section {
  id: string;
  project_id: string;
  type: 'hero' | 'features' | 'pricing' | 'cta' | 'footer' | 'testimonials' | 'faq' | 'contact' | 'about' | 'custom';
  content: string;
  styles: Record<string, unknown>;
  order: number;
  visible: boolean;
  created_at: string;
  updated_at: string;
}
```

### generations

Tracks AI generation history for auditing and rollback.

```sql
CREATE TABLE generations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id    UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  section_id    UUID REFERENCES sections(id) ON DELETE SET NULL,
  mode          TEXT NOT NULL CHECK (mode IN ('full_page', 'section', 'template')),
  prompt        TEXT NOT NULL,
  response      TEXT NOT NULL,        -- Full AI response
  tokens_used   INTEGER NOT NULL DEFAULT 0,
  model         TEXT NOT NULL,        -- e.g. "claude-3-opus-20240229"
  duration_ms   INTEGER NOT NULL DEFAULT 0,
  approved      BOOLEAN,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_generations_project_id ON generations(project_id);
CREATE INDEX idx_generations_created_at ON generations(project_id, created_at DESC);

ALTER TABLE generations ENABLE ROW LEVEL SECURITY;
CREATE POLICY generations_select_via_project ON generations FOR SELECT
  USING (EXISTS (SELECT 1 FROM projects WHERE id = project_id AND user_id = auth.uid()));
```

**TypeScript Type:**
```typescript
interface Generation {
  id: string;
  project_id: string;
  section_id: string | null;
  mode: 'full_page' | 'section' | 'template';
  prompt: string;
  response: string;
  tokens_used: number;
  model: string;
  duration_ms: number;
  approved: boolean | null;
  created_at: string;
}
```

### deployments

Tracks deployment attempts and current state.

```sql
CREATE TABLE deployments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id      UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  platform        TEXT NOT NULL CHECK (platform IN ('vercel', 'cloudflare')),
  status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'building', 'deploying', 'live', 'failed', 'cancelled')),
  url             TEXT,
  custom_domain   TEXT,
  version         TEXT,               -- git commit SHA or version tag
  error_message   TEXT,
  started_at      TIMESTAMPTZ,
  completed_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_deployments_project_id ON deployments(project_id);
CREATE INDEX idx_deployments_status ON deployments(status);

ALTER TABLE deployments ENABLE ROW LEVEL SECURITY;
CREATE POLICY deployments_select_own ON deployments FOR SELECT USING (user_id = auth.uid());
CREATE POLICY deployments_insert_own ON deployments FOR INSERT WITH CHECK (user_id = auth.uid());
```

**TypeScript Type:**
```typescript
interface Deployment {
  id: string;
  project_id: string;
  user_id: string;
  platform: 'vercel' | 'cloudflare';
  status: 'pending' | 'building' | 'deploying' | 'live' | 'failed' | 'cancelled';
  url: string | null;
  custom_domain: string | null;
  version: string | null;
  error_message: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}
```

### deployment_logs

Streamed build log entries for each deployment.

```sql
CREATE TABLE deployment_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deployment_id   UUID NOT NULL REFERENCES deployments(id) ON DELETE CASCADE,
  level           TEXT NOT NULL CHECK (level IN ('info', 'warn', 'error')),
  message         TEXT NOT NULL,
  timestamp       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_deployment_logs_deployment_id ON deployment_logs(deployment_id);
CREATE INDEX idx_deployment_logs_timestamp ON deployment_logs(deployment_id, timestamp);

ALTER TABLE deployment_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY deployment_logs_select_via_deployment ON deployment_logs FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM deployments WHERE id = deployment_id AND user_id = auth.uid()
  ));
```

### templates

Curated website templates available to all users.

```sql
CREATE TABLE templates (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  description   TEXT,
  category      TEXT NOT NULL CHECK (category IN ('business', 'portfolio', 'saas', 'ecommerce', 'blog')),
  thumbnail_url TEXT,
  is_public     BOOLEAN NOT NULL DEFAULT true,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_templates_category ON templates(category);

ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
CREATE POLICY templates_select_public ON templates FOR SELECT USING (is_public = true);
CREATE POLICY templates_all_admin ON templates FOR ALL USING (auth.role() = 'admin');
```

### template_sections

Pre-defined sections within a template.

```sql
CREATE TABLE template_sections (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id   UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  type          TEXT NOT NULL,
  content       TEXT NOT NULL DEFAULT '',
  order         INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_template_sections_template_id ON template_sections(template_id);

ALTER TABLE template_sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY template_sections_select_public ON template_sections FOR SELECT
  USING (EXISTS (SELECT 1 FROM templates WHERE id = template_id AND is_public = true));
```

### subscriptions

Billing and subscription information.

```sql
CREATE TABLE subscriptions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  plan              TEXT NOT NULL CHECK (plan IN ('free', 'pro', 'enterprise')),
  status            TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'past_due', 'canceled', 'expired')),
  current_period_start TIMESTAMPTZ,
  current_period_end   TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY subscriptions_select_own ON subscriptions FOR SELECT USING (user_id = auth.uid());
CREATE POLICY subscriptions_update_own ON subscriptions FOR UPDATE USING (user_id = auth.uid());
```

### api_keys

User-generated API keys for programmatic access.

```sql
CREATE TABLE api_keys (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  key_prefix    TEXT NOT NULL,        -- First 8 chars for identification
  key_hash      TEXT NOT NULL,        -- bcrypt hash of full key
  last_used_at  TIMESTAMPTZ,
  expires_at    TIMESTAMPTZ,
  is_active     BOOLEAN NOT NULL DEFAULT true,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_api_keys_user_id ON api_keys(user_id);

ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
CREATE POLICY api_keys_select_own ON api_keys FOR SELECT USING (user_id = auth.uid());
CREATE POLICY api_keys_insert_own ON api_keys FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY api_keys_delete_own ON api_keys FOR DELETE USING (user_id = auth.uid());
```

## Supabase Storage

```
bucket: project-assets
  /{user_id}/{project_id}/thumbnails/
  /{user_id}/{project_id}/assets/

bucket: template-assets
  /{template_id}/thumbnails/
  /{template_id}/screenshots/

bucket: avatars
  /{user_id}/
```

Storage RLS:
```sql
-- project-assets: users can CRUD their own folders
CREATE POLICY storage_project_assets_own ON storage.objects
  FOR ALL USING (
    bucket_id = 'project-assets'
    AND auth.role() = 'authenticated'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- template-assets: public read only
CREATE POLICY storage_template_assets_read ON storage.objects
  FOR SELECT USING (bucket_id = 'template-assets');
```

## Common Functions

```sql
-- Timestamp update trigger function
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```
