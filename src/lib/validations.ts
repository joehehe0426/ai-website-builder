import { z } from 'zod';

export const generateSchema = z.object({
  prompt: z
    .string()
    .min(1, 'Prompt is required')
    .max(5000, 'Prompt must be under 5000 characters'),
  mode: z.enum(['prompt-to-code', 'template-ai', 'section-iteration']),
  templateId: z.string().optional(),
  existingHtml: z.string().optional(),
  sectionIndex: z.number().int().min(0).optional(),
});

export const generateSectionSchema = z.object({
  prompt: z
    .string()
    .min(1, 'Prompt is required')
    .max(2000, 'Prompt must be under 2000 characters'),
  existingHtml: z.string().min(1, 'Existing HTML is required'),
  sectionIndex: z.number().int().min(0),
});

export const createProjectSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(200, 'Name must be under 200 characters'),
  description: z
    .string()
    .max(2000, 'Description must be under 2000 characters')
    .optional()
    .default(''),
  html: z.string().optional(),
  templateId: z.string().optional(),
});

export const updateProjectSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(200, 'Name must be under 200 characters')
    .optional(),
  description: z
    .string()
    .max(2000, 'Description must be under 2000 characters')
    .optional(),
  html: z.string().optional(),
});
