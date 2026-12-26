import { NextResponse } from 'next/server';
import { providerCatalog } from '../../../../lib/office.js';
import { handleError } from '../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(await providerCatalog());
  } catch (err) {
    return handleError(err);
  }
}
