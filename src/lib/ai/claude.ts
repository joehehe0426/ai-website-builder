import Anthropic from '@anthropic-ai/sdk';
import { ANTHROPIC_MODEL, MAX_TOKENS } from '@/lib/constants';

// ---------------------------------------------------------------------------
// OpenRouter-powered Claude API integration
// Routes through OpenRouter (https://openrouter.ai) which supports the
// Anthropic Messages API natively, including tool-use.
// ---------------------------------------------------------------------------

const anthropic = new Anthropic({
  apiKey: process.env.OPENROUTER_API_KEY ?? '',
  baseURL: 'https://openrouter.ai/api/v1',
});

const SYSTEM_PROMPT = `You are an expert web developer specializing in modern, responsive HTML/CSS/JS. You generate complete, production-ready web pages using Tailwind CSS v4.

## Requirements
- Use Tailwind CSS via CDN: <script src="https://cdn.tailwindcss.com"></script>
- Always include responsive design (mobile-first)
- Use semantic HTML5 elements
- Include dark mode support using the "dark:" prefix alongside a dark mode class toggle
- Use modern CSS features (grid, flexbox, custom properties)
- Make designs visually stunning with proper spacing, typography, and color theory
- Include smooth transitions and hover effects for interactivity
- Use gradient backgrounds and modern UI patterns
- Always add data-section attributes to main sections for identification (e.g., data-section="hero", data-section="features")
- Generate the COMPLETE page, not fragments
- Include a meta viewport tag
- Keep JavaScript minimal and vanilla
- Use Font Awesome 6 for icons: <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />`;

export interface GenerateWebsiteToolInput {
  html: string;
  sections: { name: string; content: string }[];
}

export interface GenerateSectionToolInput {
  html: string;
}

/**
 * Generate a complete website using Claude with tool use for structured output.
 * Returns the parsed JSON from the generate_website tool call.
 */
export async function generateWebsiteWithClaude(
  prompt: string,
  existingContext?: string,
): Promise<GenerateWebsiteToolInput> {
  const messages: Anthropic.MessageParam[] = [];

  if (existingContext) {
    messages.push({
      role: 'user',
      content: `Here is the current page structure:\n\n${existingContext}`,
    });
    messages.push({
      role: 'assistant',
      content:
        'I understand the existing page structure. Please tell me what changes to make.',
    });
  }

  messages.push({
    role: 'user',
    content: prompt,
  });

  const response = await anthropic.messages.create({
    model: ANTHROPIC_MODEL,
    max_tokens: MAX_TOKENS,
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages,
    tools: [
      {
        name: 'generate_website',
        description:
          'Generate a complete website HTML document with named sections',
        input_schema: {
          type: 'object',
          properties: {
            html: {
              type: 'string',
              description:
                'The complete HTML document for the website, including DOCTYPE, head, and body.',
            },
            sections: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: {
                    type: 'string',
                    description:
                      'Section name (e.g., hero, features, pricing, footer)',
                  },
                  content: {
                    type: 'string',
                    description: 'The inner HTML content of this section',
                  },
                },
                required: ['name', 'content'],
              },
              description:
                'Array of named sections extracted from the HTML for iterative editing',
            },
          },
          required: ['html', 'sections'],
        },
      },
    ],
    tool_choice: { type: 'tool', name: 'generate_website' },
  });

  // Extract the tool use result
  for (const block of response.content) {
    if (block.type === 'tool_use' && block.name === 'generate_website') {
      return block.input as unknown as GenerateWebsiteToolInput;
    }
  }

  // Fallback: try to parse text as JSON
  const text = response.content
    .filter((b): b is Anthropic.TextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('\n');

  try {
    return JSON.parse(text) as GenerateWebsiteToolInput;
  } catch {
    // Wrap the raw text so we still return a valid shape
    return {
      html: text,
      sections: [{ name: 'page', content: text }],
    };
  }
}

/**
 * Generate a replacement for a single section using Claude.
 * Returns only the HTML for the section being replaced.
 */
export async function generateSectionWithClaude(
  prompt: string,
  existingHtml: string,
  sectionIndex: number,
  sections: { name: string; content: string }[],
): Promise<string> {
  const sectionContext = sections
    .map(
      (s, i) =>
        `[Section ${i}] name="${s.name}"\n${i === sectionIndex ? '<<< THIS IS THE SECTION TO REPLACE >>>\n' : ''}${s.content}\n`,
    )
    .join('\n---\n');

  const messages: Anthropic.MessageParam[] = [
    {
      role: 'user',
      content: `Here is the full page HTML. Find section at index ${sectionIndex} and regenerate only that section.\n\n${existingHtml}`,
    },
    {
      role: 'assistant',
      content:
        'I understand the page structure. Please tell me what changes to make to that section.',
    },
    {
      role: 'user',
      content: `Rewrite section ${sectionIndex} based on this request: "${prompt}"\n\nThe section indices are:\n${sectionContext}`,
    },
  ];

  const response = await anthropic.messages.create({
    model: ANTHROPIC_MODEL,
    max_tokens: MAX_TOKENS,
    system: [
      {
        type: 'text',
        text: `${SYSTEM_PROMPT}\n\nThe user will ask you to regenerate a single section of an existing page. Return ONLY the HTML for that section — no <html>, <head>, or <body> tags. The section must have a data-section attribute matching the original.`,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages,
    tools: [
      {
        name: 'generate_section',
        description: 'Generate replacement HTML for a single page section',
        input_schema: {
          type: 'object',
          properties: {
            html: {
              type: 'string',
              description:
                'The replacement HTML for this section only (no <html>, <head>, or <body> tags)',
            },
          },
          required: ['html'],
        },
      },
    ],
    tool_choice: { type: 'tool', name: 'generate_section' },
  });

  for (const block of response.content) {
    if (block.type === 'tool_use' && block.name === 'generate_section') {
      return (block.input as GenerateSectionToolInput).html;
    }
  }

  // Fallback to text content
  return response.content
    .filter((b): b is Anthropic.TextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('\n');
}
