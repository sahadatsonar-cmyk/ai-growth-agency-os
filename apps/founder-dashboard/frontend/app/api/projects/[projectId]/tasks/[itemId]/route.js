import { NextResponse } from 'next/server';
import { TASK_STATES, ValidationError, updateItem } from '../../../../../../lib/records.js';
import { handleError, readJson } from '../../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  try {
    const { projectId, itemId } = await params;
    const body = await readJson(request);
    if (!TASK_STATES.has(body?.state)) {
      throw new ValidationError('Invalid task state');
    }
    const updated = updateItem(projectId, 'TASKS.md', 'task', itemId, {
      State: body.state,
    });
    return NextResponse.json(updated);
  } catch (err) {
    return handleError(err);
  }
}
