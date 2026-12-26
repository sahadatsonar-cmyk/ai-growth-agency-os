import { NextResponse } from 'next/server';
import {
  DECISIONS,
  ValidationError,
  requireString,
  stamp,
  updateItem,
} from '../../../../../../lib/records.js';
import { handleError, readJson } from '../../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  try {
    const { projectId, itemId } = await params;
    const body = await readJson(request);
    if (!DECISIONS.has(body?.decision)) {
      throw new ValidationError('Invalid decision');
    }
    const note = requireString(body, 'note', { min: 1, max: 500 });
    const updated = updateItem(projectId, 'APPROVALS.md', 'request', itemId, {
      Decision: body.decision,
      Recorded: stamp(),
      Note: `${note} | Founder decision recorded locally`,
    });
    return NextResponse.json(updated);
  } catch (err) {
    return handleError(err);
  }
}
