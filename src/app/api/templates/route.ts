import { NextRequest, NextResponse } from 'next/server';
import { listTemplates, registerTemplate } from '@/lib/data-store';
import { SEED_TEMPLATES } from '@/lib/ai/templates';
import { STATUS_CODES } from '@/lib/constants';

// ---------------------------------------------------------------------------
// Seed templates into the store at module load time (first call).
// In production this would happen on app start, but Next.js edge/serverless
// requires lazy initialisation.
// ---------------------------------------------------------------------------

let seeded = false;

function ensureSeeded(): void {
  if (seeded) return;
  for (const tmpl of SEED_TEMPLATES) {
    registerTemplate(tmpl);
  }
  seeded = true;
}

// ---------------------------------------------------------------------------
// GET /api/templates
// Returns the list of available templates. Supports ?category= filter.
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    ensureSeeded();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') ?? undefined;

    const templates = listTemplates(category);

    // Return metadata only (strip previewHtml for list view, or keep it
    // trimmed for thumbnails). We keep the full previewHtml so the frontend
    // can render iframes.
    return NextResponse.json(
      { templates },
      { status: STATUS_CODES.OK },
    );
  } catch (error) {
    console.error('Templates error:', error);
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      {
        error: message,
        code: 'TEMPLATES_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}
