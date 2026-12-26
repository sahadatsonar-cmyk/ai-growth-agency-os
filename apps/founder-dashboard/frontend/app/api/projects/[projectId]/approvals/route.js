import { NextResponse } from 'next/server';
import { appendItem, requireString, stamp } from '../../../../../lib/records.js';
import { handleError, readJson } from '../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  try {
    const { projectId } = await params;
    const body = await readJson(request);
    const action = requireString(body, 'action', { min: 1, max: 300 });
    const artifact = requireString(body, 'artifact', { min: 1, max: 200 });
    const destination = requireString(body, 'destination', { min: 1, max: 200 });
    const risk = requireString(body, 'risk', { min: 1, max: 500 });
    const updated = appendItem(projectId, 'APPROVALS.md', 'request', {
      Action: action,
      Artifact: artifact,
      Destination: destination,
      'Risk and cost': risk,
      Decision: 'PENDING',
      Recorded: stamp(),
      Note: 'Awaiting Founder decision',
    });
    return NextResponse.json(updated, { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
