import { NextRequest, NextResponse } from 'next/server';
import { generateSectionSchema } from '@/lib/validations';
import { generateSection, parseSections } from '@/lib/ai/generate';
import { STATUS_CODES } from '@/lib/constants';
import type { GenerateSectionResponse } from '@/types';

// ---------------------------------------------------------------------------
// POST /api/generate/section
// Standalone section iteration endpoint.
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const parsed = generateSectionSchema.safeParse(body);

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

    const { prompt, existingHtml, sectionIndex } = parsed.data;

    // Validate that the existing HTML has parseable sections
    const sections = parseSections(existingHtml);
    if (sections.length === 0) {
      return NextResponse.json(
        {
          error:
            'No sections found in existing HTML. Each major section must have a data-section attribute.',
          code: 'PARSE_ERROR',
          status: STATUS_CODES.BAD_REQUEST,
        },
        { status: STATUS_CODES.BAD_REQUEST },
      );
    }

    if (sectionIndex < 0 || sectionIndex >= sections.length) {
      return NextResponse.json(
        {
          error: `Section index ${sectionIndex} is out of range. Page has ${sections.length} sections.`,
          code: 'INVALID_INDEX',
          status: STATUS_CODES.BAD_REQUEST,
        },
        { status: STATUS_CODES.BAD_REQUEST },
      );
    }

    const updatedHtml = await generateSection(prompt, existingHtml, sectionIndex);

    const response: GenerateSectionResponse = {
      html: updatedHtml,
    };

    return NextResponse.json(response, { status: STATUS_CODES.OK });
  } catch (error) {
    console.error('Generate section error:', error);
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
