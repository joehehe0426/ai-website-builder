# API Contract

## Overview

All API routes follow the Next.js 15 App Router conventions. Endpoints are prefixed with `/api/`. Responses are JSON. Authentication is handled via NextAuth.js session tokens.

## Endpoints

### Authentication (NextAuth.js)

#### `POST /api/auth/signin`
Authenticate user via email/password or OAuth provider.

| Method | Auth | Rate Limited |
|---|---|---|
| POST | No | Yes (5/min/IP) |

**Providers:** credentials, google, github

#### `POST /api/auth/signout`
Invalidate current session.

| Method | Auth | Rate Limited |
|---|---|---|
| POST | Yes | No |

#### `GET /api/auth/session`
Get current session data.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | Yes | No |

**Response:** `Session | null`

### Projects CRUD

#### `GET /api/projects`
List current user's projects.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | Yes | No |

**Query Params:**
- `limit` (number, default 20)
- `offset` (number, default 0)
- `sort` (enum: `updated_at`, `created_at`, `name`)

**Response:**
```json
{
  "projects": [
    {
      "id": "uuid",
      "name": "string",
      "description": "string | null",
      "thumbnail_url": "string | null",
      "created_at": "ISO8601",
      "updated_at": "ISO8601"
    }
  ],
  "total": 42
}
```

#### `POST /api/projects`
Create a new project.

| Method | Auth | Rate Limited |
|---|---|---|
| POST | Yes | Yes (30/min) |

**Request Body (zod):**
```typescript
{
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  template_id: z.string().uuid().optional() // Start from template
}
```

#### `GET /api/projects/[id]`
Get a single project with all sections.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | Yes | No |

**Response:** Full project object with `sections[]`

#### `PUT /api/projects/[id]`
Update project metadata.

| Method | Auth | Rate Limited |
|---|---|---|
| PUT | Yes | Yes (60/min) |

**Request Body (zod):**
```typescript
{
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  thumbnail_url: z.string().url().optional()
}
```

#### `DELETE /api/projects/[id]`
Delete a project and all associated data.

| Method | Auth | Rate Limited |
|---|---|---|
| DELETE | Yes | Yes (10/min) |

**Note:** Cascading delete for sections, generations, deployments.

### AI Generation

#### `POST /api/generate`
Full page generation from natural language prompt.

| Method | Auth | Rate Limited |
|---|---|---|
| POST | Yes | Yes (10/min) |

**Request Body (zod):**
```typescript
{
  project_id: z.string().uuid(),
  prompt: z.string().min(10).max(2000),
  mode: z.enum(["full_page"]),
  style: z.enum(["modern", "minimal", "bold", "elegant", "playful"]).optional(),
  tone: z.enum(["professional", "casual", "luxury", "technical"]).optional()
}
```

**Response:**
```typescript
{
  generation_id: "uuid",
  sections: Array<{
    id: "uuid",
    type: "hero" | "features" | "pricing" | "cta" | "footer" | "custom",
    content: string,           // Sanitized HTML/JSX
    order: number
  }>,
  preview_url: "string"        // Temporary preview URL
}
```

**Response Headers:** `X-Generation-Tokens: 1234` (token usage tracking)

#### `POST /api/generate/section`
Regenerate a single section within an existing page.

| Method | Auth | Rate Limited |
|---|---|---|
| POST | Yes | Yes (20/min) |

**Request Body (zod):**
```typescript
{
  project_id: z.string().uuid(),
  section_id: z.string().uuid(),
  prompt: z.string().min(5).max(1000),
  preserve_styles: z.boolean().default(true)
}
```

### Templates

#### `GET /api/templates`
List available website templates.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | No | Yes (30/min) |

**Query Params:**
- `category` (enum: `business`, `portfolio`, `saas`, `ecommerce`, `blog`)
- `limit`, `offset`

#### `GET /api/templates/[id]`
Get template details with all sections.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | No | Yes (30/min) |

### Deployments

#### `GET /api/deployments`
List deployments for a project.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | Yes | No |

**Query Params:** `project_id` (required)

#### `POST /api/deployments`
Create a new deployment.

| Method | Auth | Rate Limited |
|---|---|---|
| POST | Yes | Yes (5/min) |

**Request Body (zod):**
```typescript
{
  project_id: z.string().uuid(),
  platform: z.enum(["vercel", "cloudflare"]),
  custom_domain: z.string().optional()
}
```

#### `GET /api/deployments/[id]/logs`
Stream deployment build logs via SSE.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | Yes | No |

**Response:** Server-Sent Events stream
```
event: log
data: {"line": "Cloning repository...", "timestamp": "ISO8601", "level": "info"}

event: log
data: {"line": "Installing dependencies...", "timestamp": "ISO8601", "level": "info"}

event: complete
data: {"deployment_id": "uuid", "url": "https://..."}

event: error
data: {"message": "Build failed", "code": "BUILD_ERROR"}
```

### Preview

#### `GET /api/preview/[projectId]`
Get preview content for a project.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | Yes | Yes (60/min) |

**Response Headers:**
```
Content-Security-Policy: sandbox allow-scripts; default-src 'none'; ...
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
```

### Health

#### `GET /api/health`
Health check endpoint.

| Method | Auth | Rate Limited |
|---|---|---|
| GET | No | No |

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "ISO8601",
  "version": "1.0.0",
  "uptime": 12345,
  "checks": {
    "database": "ok",
    "ai_provider": "ok",
    "storage": "ok"
  }
}
```

## Error Response Format

All errors follow a consistent format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable description",
    "details": [
      {
        "field": "prompt",
        "message": "Must be at least 10 characters"
      }
    ],
    "request_id": "uuid"
  }
}
```

## Error Codes

| Code | HTTP Status | Description |
|---|---|---|
| `VALIDATION_ERROR` | 400 | Request body failed zod validation |
| `UNAUTHORIZED` | 401 | Missing or invalid session |
| `FORBIDDEN` | 403 | No access to resource |
| `NOT_FOUND` | 404 | Resource does not exist |
| `RATE_LIMITED` | 429 | Too many requests |
| `AI_ERROR` | 502 | AI provider returned error |
| `QUOTA_EXCEEDED` | 403 | Generation quota exhausted |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

## Rate Limits

| Endpoint Group | Limit | Window |
|---|---|---|
| Auth (signin) | 5 | 1 minute |
| AI Generation (full) | 10 | 1 minute |
| AI Generation (section) | 20 | 1 minute |
| Projects (write) | 30 | 1 minute |
| Deployments | 5 | 1 minute |
| Preview | 60 | 1 minute |
| Templates (read) | 30 | 1 minute |
