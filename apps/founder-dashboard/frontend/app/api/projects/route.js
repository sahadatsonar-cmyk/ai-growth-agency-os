import { NextResponse } from 'next/server';
import { createProject, projectList, requireString } from '../../../lib/records.js';
import { handleError, readJson } from '../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(projectList());
  } catch (err) {
    return handleError(err);
  }
}

export async function POST(request) {
  try {
    const body = await readJson(request);
    const title = requireString(body, 'title', { min: 1, max: 120 });
    const division = requireString(body, 'division', { min: 1, max: 120 });
    const objective = requireString(body, 'objective', { min: 1, max: 4000 });
    const owner = requireString(body, 'owner', { min: 1, max: 120, defaultValue: 'Founder' });
    return NextResponse.json(createProject(title, division, objective, owner), { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
