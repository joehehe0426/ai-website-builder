export const GENERATION_MODES = {
  PROMPT_TO_CODE: 'prompt-to-code',
  TEMPLATE_AI: 'template-ai',
  SECTION_ITERATION: 'section-iteration',
} as const;

export const STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const RATE_LIMIT = {
  WINDOW_MS: 60_000,
  MAX_REQUESTS: 20,
} as const;

export const ANTHROPIC_MODEL = 'claude-sonnet-4-20250514';
export const OPENAI_MODEL = 'gpt-4-turbo-preview';
export const MAX_TOKENS = 8192;

export const SECTION_ATTR = 'data-section';
