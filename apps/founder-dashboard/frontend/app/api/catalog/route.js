import { NextResponse } from 'next/server';
import { divisionCatalog } from '../../../lib/catalog.js';
import { handleError } from '../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(divisionCatalog());
  } catch (err) {
    return handleError(err);
  }
}
