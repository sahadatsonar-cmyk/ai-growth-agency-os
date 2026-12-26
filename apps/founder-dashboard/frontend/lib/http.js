import { NextResponse } from 'next/server';
import { NotFoundError, ValidationError } from './records.js';
import { OfficeConflictError, OfficeNotFoundError } from './office.js';

export function handleError(err) {
  if (err instanceof NotFoundError || err instanceof OfficeNotFoundError) {
    return NextResponse.json({ detail: err.message }, { status: 404 });
  }
  if (err instanceof OfficeConflictError) {
    return NextResponse.json({ detail: err.message }, { status: 409 });
  }
  if (err instanceof ValidationError) {
    return NextResponse.json({ detail: err.message }, { status: 422 });
  }
  console.error('[api]', err);
  return NextResponse.json({ detail: 'Internal server error' }, { status: 500 });
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw new ValidationError('Invalid JSON body');
  }
}
