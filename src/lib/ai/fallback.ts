import { OPENAI_MODEL, MAX_TOKENS } from '@/lib/constants';

// ---------------------------------------------------------------------------
// GPT-4 Turbo fallback for when Claude API is unavailable.
// Same interface as claude.ts — structured output via JSON mode.
// ---------------------------------------------------------------------------

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `You are an expert web developer specializing in modern, responsive HTML/CSS/JS. You generate complete, production-ready web pages using Tailwind CSS v4.

Requirements:
- Use Tailwind CSS via CDN: <script src="https://cdn.tailwindcss.com"></script>
- Always include responsive design (mobile-first)
- Use semantic HTML5 elements
- Include dark mode support using the "dark:" prefix
- Use modern CSS features (grid, flexbox, custom properties)
- Make designs visually stunning with proper spacing, typography, and color theory
- Include smooth transitions and hover effects
- Use gradient backgrounds and modern UI patterns
- Always add data-section attributes to main sections for identification
- Generate the COMPLETE page, not fragments
- Include a meta viewport tag
- Keep JavaScript minimal and vanilla

You MUST respond with valid JSON in this exact format:
{
  "html": "the complete HTML document",
  "sections": [
    { "name": "hero", "content": "the inner HTML of this section" },
    { "name": "features", "content": "..." }
  ]
}`;

const SYSTEM_PROMPT_SECTION = `${SYSTEM_PROMPT}

The user will ask you to regenerate a single section. Reply with JSON:
{
  "html": "the replacement HTML for just this section (no <html>/<head>/<body> tags)"
}`;

interface GenerateWebsiteResult {
  html: string;
  sections: { name: string; content: string }[];
}

interface GenerateSectionResult {
  html: string;
}

async function callOpenAI(
  messages: OpenAIMessage[],
  systemPrompt: string,
): Promise<string> {
  const response = await fetch(
    'https://api.openai.com/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages,
        temperature: 0.7,
        max_tokens: MAX_TOKENS,
        response_format: { type: 'json_object' },
      }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `OpenAI API error (${response.status}): ${errorText}`,
    );
  }

  const data = await response.json();
  const content: string = data.choices?.[0]?.message?.content ?? '';

  // Find the JSON object in the response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to parse JSON from OpenAI response');
  }

  return jsonMatch[0];
}

/**
 * Generate a complete website using GPT-4 Turbo (fallback).
 */
export async function generateWebsiteWithGPT4(
  prompt: string,
  existingContext?: string,
): Promise<GenerateWebsiteResult> {
  const messages: OpenAIMessage[] = [];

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
    content: `Generate a complete website based on this prompt: "${prompt}"`,
  });

  const jsonStr = await callOpenAI(messages, SYSTEM_PROMPT);
  const result = JSON.parse(jsonStr) as GenerateWebsiteResult;

  return {
    html: result.html ?? '',
    sections: result.sections ?? [],
  };
}

/**
 * Generate a replacement for a single section using GPT-4 Turbo (fallback).
 */
export async function generateSectionWithGPT4(
  prompt: string,
  existingHtml: string,
  sections: { name: string; content: string }[],
  sectionIndex: number,
): Promise<string> {
  const sectionContext = sections
    .map(
      (s, i) =>
        `[Section ${i}] name="${s.name}"\n${i === sectionIndex ? '<<< THIS IS THE SECTION TO REPLACE >>>\n' : ''}${s.content}\n`,
    )
    .join('\n---\n');

  const messages: OpenAIMessage[] = [
    {
      role: 'user',
      content: `Full page HTML:\n${existingHtml}`,
    },
    {
      role: 'user',
      content: `Rewrite section at index ${sectionIndex} based on: "${prompt}"\n\nThe sections are:\n${sectionContext}`,
    },
  ];

  const jsonStr = await callOpenAI(messages, SYSTEM_PROMPT_SECTION);
  const result = JSON.parse(jsonStr) as GenerateSectionResult;

  return result.html;
}
