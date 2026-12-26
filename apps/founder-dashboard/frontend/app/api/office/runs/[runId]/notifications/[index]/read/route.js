import { NextResponse } from 'next/server';
import { acknowledgeNotification } from '../../../../../../../../lib/office.js';
import { ValidationError } from '../../../../../../../../lib/records.js';
import { handleError } from '../../../../../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(_request, { params }) {
  try {
    const { runId, index } = await params;
    const parsedIndex = Number(index);
    if (!/^\d+$/.test(index) || !Number.isSafeInteger(parsedIndex)) {
      throw new ValidationError('Invalid notification index');
    }
    return NextResponse.json(acknowledgeNotification(runId, parsedIndex));
  } catch (err) {
    return handleError(err);
  }
}
