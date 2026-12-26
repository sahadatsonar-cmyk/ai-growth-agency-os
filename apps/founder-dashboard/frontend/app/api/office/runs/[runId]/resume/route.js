import { NextResponse } from 'next/server';
import { resumeRun } from '../../../../../../lib/office.js';
import { handleError } from '../../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(_request, { params }) {
  try {
    const { runId } = await params;
    return NextResponse.json(await resumeRun(runId));
  } catch (err) {
    return handleError(err);
  }
}
