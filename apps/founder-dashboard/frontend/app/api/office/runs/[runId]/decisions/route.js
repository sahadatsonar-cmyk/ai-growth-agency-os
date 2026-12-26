import { NextResponse } from 'next/server';
import { recordDecision } from '../../../../../../lib/office.js';
import { ValidationError, requireString } from '../../../../../../lib/records.js';
import { handleError, readJson } from '../../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  try {
    const { runId } = await params;
    const body = await readJson(request);
    const gate = requireString(body, 'gate', { min: 1, max: 32 });
    if (!['SCOPE', 'HANDOFF'].includes(gate)) {
      throw new ValidationError('Invalid gate');
    }
    const artifact = requireString(body, 'artifact', { min: 1, max: 200 });
    const destination = requireString(body, 'destination', { min: 1, max: 200 });
    const decision = requireString(body, 'decision', { min: 1, max: 32 });
    if (!['APPROVED', 'DENIED'].includes(decision)) {
      throw new ValidationError('Invalid decision');
    }
    const note = requireString(body, 'note', { min: 1, max: 500 });
    return NextResponse.json(recordDecision(runId, gate, artifact, destination, decision, note));
  } catch (err) {
    return handleError(err);
  }
}
