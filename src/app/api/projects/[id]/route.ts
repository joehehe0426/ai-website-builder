import { NextRequest, NextResponse } from 'next/server';
import { updateProjectSchema } from '@/lib/validations';
import { getProject, updateProject, deleteProject } from '@/lib/data-store';
import { parseSections } from '@/lib/ai/generate';
import { STATUS_CODES } from '@/lib/constants';

// ---------------------------------------------------------------------------
// GET /api/projects/[id]
// Get a single project by ID.
// ---------------------------------------------------------------------------

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;
    const project = getProject(id);

    if (!project) {
      return NextResponse.json(
        {
          error: `Project not found: ${id}`,
          code: 'NOT_FOUND',
          status: STATUS_CODES.NOT_FOUND,
        },
        { status: STATUS_CODES.NOT_FOUND },
      );
    }

    return NextResponse.json({ project }, { status: STATUS_CODES.OK });
  } catch (error) {
    console.error('Get project error:', error);
    return NextResponse.json(
      {
        error: 'Failed to get project',
        code: 'PROJECT_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}

// ---------------------------------------------------------------------------
// PUT /api/projects/[id]
// Update a project (name, description, html).
// ---------------------------------------------------------------------------

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    // Check the project exists first
    const existing = getProject(id);
    if (!existing) {
      return NextResponse.json(
        {
          error: `Project not found: ${id}`,
          code: 'NOT_FOUND',
          status: STATUS_CODES.NOT_FOUND,
        },
        { status: STATUS_CODES.NOT_FOUND },
      );
    }

    const body = await request.json();
    const parsed = updateProjectSchema.safeParse(body);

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

    const updateData: Record<string, unknown> = { ...parsed.data };

    // If html is being updated, re-parse sections
    if (updateData.html) {
      updateData.sections = parseSections(updateData.html as string);
    }

    const updated = updateProject(
      id,
      updateData as {
        name?: string;
        description?: string;
        html?: string;
        sections?: { name: string; content: string }[];
      },
    );

    if (!updated) {
      return NextResponse.json(
        {
          error: `Failed to update project: ${id}`,
          code: 'UPDATE_ERROR',
          status: STATUS_CODES.INTERNAL_ERROR,
        },
        { status: STATUS_CODES.INTERNAL_ERROR },
      );
    }

    return NextResponse.json({ project: updated }, { status: STATUS_CODES.OK });
  } catch (error) {
    console.error('Update project error:', error);
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      {
        error: message,
        code: 'PROJECT_UPDATE_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}

// ---------------------------------------------------------------------------
// DELETE /api/projects/[id]
// Delete a project by ID.
// ---------------------------------------------------------------------------

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    const deleted = deleteProject(id);
    if (!deleted) {
      return NextResponse.json(
        {
          error: `Project not found: ${id}`,
          code: 'NOT_FOUND',
          status: STATUS_CODES.NOT_FOUND,
        },
        { status: STATUS_CODES.NOT_FOUND },
      );
    }

    return NextResponse.json(
      { success: true, id },
      { status: STATUS_CODES.OK },
    );
  } catch (error) {
    console.error('Delete project error:', error);
    return NextResponse.json(
      {
        error: 'Failed to delete project',
        code: 'PROJECT_DELETE_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}
