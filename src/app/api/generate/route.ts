import { NextRequest, NextResponse } from 'next/server';
import { generateSchema } from '@/lib/validations';
import { generateWebsite } from '@/lib/ai/generate';
import { STATUS_CODES } from '@/lib/constants';
import type { GenerateResponse } from '@/types';

// ---------------------------------------------------------------------------
// POST /api/generate
// Main generation endpoint — supports all 3 modes.
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const parsed = generateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues.map((i) => i.message).join(', '),
          code: 'VALIDATION_ERROR',
          status: STATUS_CODES.BAD_REQUEST,
        },
        { status: STATUS_CODES.BAD_REQUEST },
      );
    }

    const { prompt, mode, templateId, existingHtml, sectionIndex } = parsed.data;

    // De-duplicate logic for mode routing
    switch (mode) {
      case 'prompt-to-code': {
        const result = await generateWebsite(prompt, templateId);
        const response: GenerateResponse = {
          html: result.html,
          sections: result.sections,
          templateId: result.templateId,
        };
        return NextResponse.json(response, { status: STATUS_CODES.OK });
      }

      case 'template-ai': {
        if (!templateId) {
          return NextResponse.json(
            {
              error: 'templateId is required when mode is template-ai',
              code: 'VALIDATION_ERROR',
              status: STATUS_CODES.BAD_REQUEST,
            },
            { status: STATUS_CODES.BAD_REQUEST },
          );
        }
        const result = await generateWebsite(prompt, templateId);
        const response: GenerateResponse = {
          html: result.html,
          sections: result.sections,
          templateId: result.templateId,
        };
        return NextResponse.json(response, { status: STATUS_CODES.OK });
      }

      case 'section-iteration': {
        if (!existingHtml || sectionIndex === undefined) {
          return NextResponse.json(
            {
              error:
                'existingHtml and sectionIndex are required when mode is section-iteration',
              code: 'VALIDATION_ERROR',
              status: STATUS_CODES.BAD_REQUEST,
            },
            { status: STATUS_CODES.BAD_REQUEST },
          );
        }
        // Import and call the section generation
        const { generateSection } = await import('@/lib/ai/generate');
        const updatedHtml = await generateSection(
          prompt,
          existingHtml,
          sectionIndex,
        );

        // Re-parse sections from the updated page
        const { parseSections } = await import('@/lib/ai/generate');
        const updatedSections = parseSections(updatedHtml);

        const response: GenerateResponse = {
          html: updatedHtml,
          sections: updatedSections,
        };
        return NextResponse.json(response, { status: STATUS_CODES.OK });
      }

      default:
        return NextResponse.json(
          {
            error: `Unknown mode: ${mode}`,
            code: 'VALIDATION_ERROR',
            status: STATUS_CODES.BAD_REQUEST,
          },
          { status: STATUS_CODES.BAD_REQUEST },
        );
    }
  } catch (error) {
    console.error('Generate error:', error);
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      {
        error: message,
        code: 'GENERATION_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}
