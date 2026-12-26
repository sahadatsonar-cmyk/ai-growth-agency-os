import { NextResponse } from 'next/server';
import { getRun } from '../../../../../lib/office.js';
import { handleError } from '../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  try {
    const { runId } = await params;
    return NextResponse.json(getRun(runId));
  } catch (err) {
    return handleError(err);
  }
}
