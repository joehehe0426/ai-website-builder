import type { Project, Template } from '@/types';

// ---------------------------------------------------------------------------
// In-memory data store with CRUD operations
// Firestore-ready interface — swap the Map for Firestore calls when credentials
// are configured.
// ---------------------------------------------------------------------------

const projects = new Map<string, Project>();
const templates = new Map<string, Template>();

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

let nextId = 1;

function generateId(): string {
  const id = `proj_${nextId}`;
  nextId += 1;
  return id;
}

/** List all projects, optionally filtered by userId. Sorted by updatedAt desc. */
export function listProjects(userId?: string): Project[] {
  const all = Array.from(projects.values());
  const filtered = userId
    ? all.filter((p) => p.userId === userId)
    : all;
  return filtered.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

/** Get a single project by ID. */
export function getProject(id: string): Project | undefined {
  return projects.get(id);
}

/** Create a new project and return it. */
export function createProject(data: {
  name: string;
  description?: string;
  html?: string;
  sections?: { name: string; content: string }[];
  templateId?: string;
  userId?: string;
}): Project {
  const now = new Date().toISOString();
  const project: Project = {
    id: generateId(),
    name: data.name,
    description: data.description ?? '',
    html: data.html ?? '',
    sections: data.sections ?? [],
    templateId: data.templateId ?? null,
    userId: data.userId ?? null,
    createdAt: now,
    updatedAt: now,
  };
  projects.set(project.id, project);
  return project;
}

/** Update an existing project. Returns undefined when not found. */
export function updateProject(
  id: string,
  data: Partial<{
    name: string;
    description: string;
    html: string;
    sections: { name: string; content: string }[];
  }>,
): Project | undefined {
  const existing = projects.get(id);
  if (!existing) return undefined;

  const updated: Project = {
    ...existing,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  projects.set(id, updated);
  return updated;
}

/** Delete a project. Returns true if deleted, false if not found. */
export function deleteProject(id: string): boolean {
  return projects.delete(id);
}

// ---------------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------------

/** Register a template in the store. */
export function registerTemplate(tmpl: Template): void {
  templates.set(tmpl.id, tmpl);
}

/** Get a single template by ID. */
export function getTemplate(id: string): Template | undefined {
  return templates.get(id);
}

/** List templates, optionally filtered by category. */
export function listTemplates(category?: string): Template[] {
  const all = Array.from(templates.values());
  if (!category) return all;
  return all.filter((t) => t.category === category);
}

// ---------------------------------------------------------------------------
// Test helpers
// ---------------------------------------------------------------------------

/** Clear all projects (used in tests). */
export function clearProjects(): void {
  projects.clear();
  nextId = 1;
}

/** Clear all templates (used in tests). */
export function clearTemplates(): void {
  templates.clear();
}
