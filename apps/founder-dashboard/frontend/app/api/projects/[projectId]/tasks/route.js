import { NextResponse } from 'next/server';
import { appendItem, requireString } from '../../../../../lib/records.js';
import { handleError, readJson } from '../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  try {
    const { projectId } = await params;
    const body = await readJson(request);
    const title = requireString(body, 'title', { min: 1, max: 200 });
    const owner = requireString(body, 'owner', { min: 1, max: 120, defaultValue: 'TBD' });
    const updated = appendItem(projectId, 'TASKS.md', 'task', {
      Title: title,
      State: 'TODO',
      Owner: owner,
    });
    return NextResponse.json(updated, { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
