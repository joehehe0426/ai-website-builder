import { NextRequest, NextResponse } from 'next/server';
import { createProjectSchema } from '@/lib/validations';
import { listProjects, createProject } from '@/lib/data-store';
import { generateWebsite, parseSections } from '@/lib/ai/generate';
import { STATUS_CODES } from '@/lib/constants';

// ---------------------------------------------------------------------------
// GET /api/projects
// List all projects, optionally filtered by userId.
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') ?? undefined;

    const projects = listProjects(userId);
    return NextResponse.json({ projects }, { status: STATUS_CODES.OK });
  } catch (error) {
    console.error('List projects error:', error);
    return NextResponse.json(
      {
        error: 'Failed to list projects',
        code: 'PROJECTS_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}

// ---------------------------------------------------------------------------
// POST /api/projects
// Create a new project. If a prompt is provided but no html, generate a
// website via the AI engine.
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const parsed = createProjectSchema.safeParse(body);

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

    const { name, description, html, templateId } = parsed.data;

    // If no HTML provided but a prompt was sent in the body, we could
    // generate one. Since prompt is not in createProjectSchema, we check
    // body.prompt as an optional trigger to auto-generate.
    const prompt: string | undefined = body.prompt;

    let finalHtml = html ?? '';
    let finalSections: { name: string; content: string }[] = [];

    if (!finalHtml && prompt) {
      const generated = await generateWebsite(prompt, templateId);
      finalHtml = generated.html;
      finalSections = generated.sections;
    } else if (finalHtml) {
      finalSections = parseSections(finalHtml);
    }

    const project = createProject({
      name,
      description,
      html: finalHtml,
      sections: finalSections,
      templateId,
    });

    return NextResponse.json({ project }, { status: STATUS_CODES.CREATED });
  } catch (error) {
    console.error('Create project error:', error);
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      {
        error: message,
        code: 'PROJECT_CREATE_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}
