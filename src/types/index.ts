export interface Section {
  name: string;
  content: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  html: string;
  sections: Section[];
  templateId: string | null;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  thumbnail: string;
  previewHtml: string;
}

export type TemplateCategory =
  | 'Startup'
  | 'Portfolio'
  | 'Corporate'
  | 'Blog'
  | 'SaaS'
  | 'Dark SaaS';

export type GenerationMode =
  | 'prompt-to-code'
  | 'template-ai'
  | 'section-iteration';

export interface ApiError {
  error: string;
  code: string;
  status: number;
}

export interface GenerateResponse {
  html: string;
  sections: Section[];
  templateId?: string;
}

export interface GenerateSectionResponse {
  html: string;
}

export interface GenerateRequest {
  prompt: string;
  mode: GenerationMode;
  templateId?: string;
  existingHtml?: string;
  sectionIndex?: number;
}

export interface GenerateSectionRequest {
  prompt: string;
  existingHtml: string;
  sectionIndex: number;
}
