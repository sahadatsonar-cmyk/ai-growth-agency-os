import { NextResponse } from 'next/server';
import { getArtifact } from '../../../../../../../lib/office.js';
import { handleError } from '../../../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  try {
    const { runId, version } = await params;
    return NextResponse.json(getArtifact(runId, version));
  } catch (err) {
    return handleError(err);
  }
}
