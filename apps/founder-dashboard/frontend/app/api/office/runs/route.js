import { NextResponse } from 'next/server';
import { createRun, listRuns } from '../../../../lib/office.js';
import { ValidationError, requireString } from '../../../../lib/records.js';
import { handleError, readJson } from '../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(listRuns());
  } catch (err) {
    return handleError(err);
  }
}

export async function POST(request) {
  try {
    const body = await readJson(request);
    if (body?.fictional !== true) {
      throw new ValidationError('fictional must be true');
    }
    const requestId = requireString(body, 'request_id', { min: 1, max: 100 });
    const title = requireString(body, 'title', { min: 1, max: 120 });
    const objective = requireString(body, 'objective', { min: 1, max: 4000 });
    const division = requireString(body, 'division', { min: 1, max: 60 });
    if (!['web-software', 'automation-agents'].includes(division)) {
      throw new ValidationError('Unsupported division');
    }
    const criteria = body?.acceptance_criteria;
    if (
      !Array.isArray(criteria) ||
      criteria.length < 1 ||
      criteria.length > 20 ||
      criteria.some((c) => typeof c !== 'string')
    ) {
      throw new ValidationError('acceptance_criteria must contain 1 to 20 strings');
    }
    const sections = body?.deliverable_sections;
    if (
      !Array.isArray(sections) ||
      sections.length < 1 ||
      sections.length > 20 ||
      sections.some(
        (s) =>
          !s ||
          typeof s !== 'object' ||
          typeof s.title !== 'string' ||
          s.title.length < 1 ||
          s.title.length > 120 ||
          typeof s.content !== 'string' ||
          s.content.length < 1 ||
          s.content.length > 1000
      )
    ) {
      throw new ValidationError('deliverable_sections must contain 1 to 20 valid sections');
    }
    const reviewMode = body?.review_mode ?? 'clean';
    if (!['clean', 'repairable', 'persistent'].includes(reviewMode)) {
      throw new ValidationError('Invalid review_mode');
    }
    const provider = body?.provider ?? 'local-deterministic';
    if (!['local-deterministic', 'ollama'].includes(provider)) {
      throw new ValidationError('Invalid provider');
    }
    const payload = {
      request_id: requestId,
      fictional: true,
      title,
      objective,
      division,
      acceptance_criteria: criteria,
      deliverable_sections: sections.map((s) => ({ title: s.title, content: s.content })),
    };
    if (provider === 'ollama') {
      const model = requireString(body, 'model', { min: 1, max: 200 });
      payload.provider = provider;
      payload.model = model;
    }
    return NextResponse.json(createRun(payload, reviewMode), { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
