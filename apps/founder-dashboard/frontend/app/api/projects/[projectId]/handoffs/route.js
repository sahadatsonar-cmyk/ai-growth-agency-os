import { NextResponse } from 'next/server';
import { appendItem, requireString, stamp } from '../../../../../lib/records.js';
import { handleError, readJson } from '../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  try {
    const { projectId } = await params;
    const body = await readJson(request);
    const task = requireString(body, 'task', { min: 1, max: 200 });
    const role = requireString(body, 'role', { min: 1, max: 120 });
    const inputs = requireString(body, 'inputs', { min: 1, max: 500 });
    const outputs = requireString(body, 'outputs', { min: 1, max: 500 });
    const approval = requireString(body, 'approval', { min: 1, max: 500 });
    const updated = appendItem(projectId, 'HANDOFFS.md', 'handoff', {
      Task: task,
      Role: role,
      Inputs: inputs,
      Outputs: outputs,
      'Approval needed': approval,
      State: 'PROPOSED',
      Recorded: stamp(),
    });
    return NextResponse.json(updated, { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
