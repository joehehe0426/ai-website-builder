import { generateWebsiteWithClaude, generateSectionWithClaude } from './claude';
import { generateWebsiteWithGPT4, generateSectionWithGPT4 } from './fallback';
import { getTemplate } from '@/lib/data-store';
import { SECTION_ATTR } from '@/lib/constants';
import type { Section } from '@/types';

// ---------------------------------------------------------------------------
// Section parsing helpers
// ---------------------------------------------------------------------------

/**
 * Parse an HTML string into named sections by extracting elements with
 * data-section attributes.
 */
export function parseSections(html: string): Section[] {
  const sections: Section[] = [];
  const sectionRegex = new RegExp(
    `<section[^>]*${SECTION_ATTR}\\s*=\\s*"([^"]*)"[^>]*>([\\s\\S]*?)<\\/section>`,
    'gi',
  );

  let match: RegExpExecArray | null;
  while ((match = sectionRegex.exec(html)) !== null) {
    sections.push({
      name: match[1].trim(),
      content: match[0],
    });
  }

  // Also look for div-based sections with data-section attribute
  if (sections.length === 0) {
    const divSectionRegex = new RegExp(
      `<div[^>]*${SECTION_ATTR}\\s*=\\s*"([^"]*)"[^>]*>([\\s\\S]*?)<\\/div>`,
      'gi',
    );
    while ((match = divSectionRegex.exec(html)) !== null) {
      sections.push({
        name: match[1].trim(),
        content: match[0],
      });
    }
  }

  // Also match any element with data-section attribute
  if (sections.length === 0) {
    const anySectionRegex = new RegExp(
      `<[a-z]+[^>]*${SECTION_ATTR}\\s*=\\s*"([^"]*)"[^>]*>([\\s\\S]*?)<\\/[a-z]+>`,
      'gi',
    );
    while ((match = anySectionRegex.exec(html)) !== null) {
      sections.push({
        name: match[1].trim(),
        content: match[0],
      });
    }
  }

  return sections;
}

/**
 * Assemble an array of sections back into a full HTML document.
 * Uses the first section's original wrapper (found in content) and places
 * sections inside a generic body wrapper if no full document structure exists.
 */
export function assembleHtml(sections: Section[]): string {
  if (sections.length === 0) return '';

  // If the first section already contains a full document, just join
  const firstContent = sections[0]?.content ?? '';
  if (firstContent.toLowerCase().startsWith('<!doctype') || firstContent.toLowerCase().startsWith('<html')) {
    return sections.map((s) => s.content).join('\n');
  }

  // Otherwise, try to rebuild the document by finding the body and
  // replacing its children
  const fullHtml = sections.map((s) => s.content).join('\n');
  return fullHtml;
}

// ---------------------------------------------------------------------------
// Generation orchestration
// ---------------------------------------------------------------------------

/**
 * Check if the OpenRouter / Claude API key is configured.
 */
function claudeAvailable(): boolean {
  return !!process.env.OPENROUTER_API_KEY;
}

/**
 * Generate a complete website from a prompt, optionally starting from a
 * template.
 */
export async function generateWebsite(
  prompt: string,
  templateId?: string,
): Promise<{ html: string; sections: Section[]; templateId?: string }> {
  let existingContext: string | undefined;
  let resolvedTemplateId: string | undefined;

  // Load template if specified
  if (templateId) {
    const template = getTemplate(templateId);
    if (template) {
      existingContext = template.previewHtml;
      resolvedTemplateId = templateId;
    }
  }

  if (claudeAvailable()) {
    try {
      const result = await generateWebsiteWithClaude(prompt, existingContext);
      const sections = result.sections.map((s) => ({
        name: s.name,
        content: s.content,
      }));

      return {
        html: result.html,
        sections,
        templateId: resolvedTemplateId,
      };
    } catch (claudeError) {
      console.error('Claude API failed, falling back to GPT-4:', claudeError);
      // Fall through to GPT-4
    }
  }

  // Fallback to GPT-4 Turbo
  const result = await generateWebsiteWithGPT4(prompt, existingContext);
  const sections = result.sections.map((s) => ({
    name: s.name,
    content: s.content,
  }));

  return {
    html: result.html,
    sections,
    templateId: resolvedTemplateId,
  };
}

/**
 * Generate a replacement for a single page section.
 *
 * 1. Parse existing HTML into sections.
 * 2. Use AI to regenerate the section at sectionIndex.
 * 3. Replace the section in the original HTML.
 */
export async function generateSection(
  prompt: string,
  existingHtml: string,
  sectionIndex: number,
): Promise<string> {
  const sections = parseSections(existingHtml);

  if (sections.length === 0) {
    throw new Error(
      'No sections found in existing HTML. Each major section must have a data-section attribute.',
    );
  }

  if (sectionIndex < 0 || sectionIndex >= sections.length) {
    throw new Error(
      `Section index ${sectionIndex} is out of range. There are ${sections.length} sections.`,
    );
  }

  let newSectionHtml: string;

  if (claudeAvailable()) {
    try {
      newSectionHtml = await generateSectionWithClaude(
        prompt,
        existingHtml,
        sectionIndex,
        sections,
      );
    } catch (claudeError) {
      console.error(
        'Claude section generation failed, falling back to GPT-4:',
        claudeError,
      );
      newSectionHtml = await generateSectionWithGPT4(
        prompt,
        existingHtml,
        sections,
        sectionIndex,
      );
    }
  } else {
    newSectionHtml = await generateSectionWithGPT4(
      prompt,
      existingHtml,
      sections,
      sectionIndex,
    );
  }

  // Replace the old section with the new one in the original HTML
  const oldSectionHtml = sections[sectionIndex]?.content ?? '';

  // Ensure the new section HTML has the same data-section attribute name
  const sectionName = sections[sectionIndex]?.name ?? '';
  const wrappedNewSection = ensureSectionAttribute(
    newSectionHtml,
    sectionName,
  );

  const updatedHtml = existingHtml.replace(oldSectionHtml, wrappedNewSection);

  return updatedHtml;
}

/**
 * Ensure the generated section HTML has a data-section attribute matching the
 * original name.
 */
function ensureSectionAttribute(
  html: string,
  sectionName: string,
): string {
  // Check if it already has a data-section attribute
  if (new RegExp(`${SECTION_ATTR}\\s*=`).test(html)) {
    return html.replace(
      new RegExp(`(${SECTION_ATTR}\\s*=\\s*")[^"]*(")`),
      `$1${sectionName}$2`,
    );
  }

  // Add the attribute to the opening tag
  return html.replace(
    /^<([a-zA-Z]+)([^>]*?)>/,
    `<$1 ${SECTION_ATTR}="${sectionName}"$2>`,
  );
}
