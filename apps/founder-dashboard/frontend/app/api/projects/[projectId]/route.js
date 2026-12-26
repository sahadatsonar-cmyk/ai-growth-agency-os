import { NextResponse } from 'next/server';
import { detail } from '../../../../lib/records.js';
import { handleError } from '../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  try {
    const { projectId } = await params;
    return NextResponse.json(detail(projectId));
  } catch (err) {
    return handleError(err);
  }
}
