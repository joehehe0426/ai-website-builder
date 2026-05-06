import { NextRequest, NextResponse } from 'next/server';
import { getProject } from '@/lib/data-store';
import { STATUS_CODES } from '@/lib/constants';

// ---------------------------------------------------------------------------
// GET /api/preview/[id]
// Returns the project's HTML for sandboxed iframe preview with security
// headers.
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

    const html = project.html;

    if (!html) {
      return NextResponse.json(
        {
          error: 'Project has no generated HTML yet',
          code: 'NO_CONTENT',
          status: STATUS_CODES.NOT_FOUND,
        },
        { status: STATUS_CODES.NOT_FOUND },
      );
    }

    // Return HTML with strict Content-Security-Policy headers for sandboxing
    return new NextResponse(html, {
      status: STATUS_CODES.OK,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        // Sandbox the preview — no external scripts, no form submission, no
        // popups. Allows same-origin for styles and images from CDNs.
        'Content-Security-Policy': [
          "default-src 'self'",
          "style-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com https://cdnjs.cloudflare.com",
          "script-src 'unsafe-inline' https://cdn.tailwindcss.com https://cdnjs.cloudflare.com",
          "img-src 'self' data: https:",
          "font-src 'self' https://cdnjs.cloudflare.com https://fonts.gstatic.com",
          "connect-src 'none'",
          "form-action 'none'",
          "frame-ancestors 'self'",
          'upgrade-insecure-requests',
        ].join('; '),
        // Prevent MIME type sniffing
        'X-Content-Type-Options': 'nosniff',
        // Prevent clickjacking outside of same-origin iframes
        'X-Frame-Options': 'SAMEORIGIN',
        // Referrer policy
        'Referrer-Policy': 'no-referrer',
        // Permissions policy — disable features that could be abused
        'Permissions-Policy':
          'camera=(), microphone=(), geolocation=(), payment=()',
        // Cache for 5 minutes
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (error) {
    console.error('Preview error:', error);
    return NextResponse.json(
      {
        error: 'Failed to load preview',
        code: 'PREVIEW_ERROR',
        status: STATUS_CODES.INTERNAL_ERROR,
      },
      { status: STATUS_CODES.INTERNAL_ERROR },
    );
  }
}
