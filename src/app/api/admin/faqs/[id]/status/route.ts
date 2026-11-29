// admin/src/app/api/admin/faqs/[id]/status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { faqAdminService } from '@/services/faqAdminService';
import { FaqStatus } from '@/components/faqs/types';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    if (!body.status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 });
    }

    const updated = faqAdminService.updateFaqStatus(id, body.status as FaqStatus);

    if (!updated) {
      return NextResponse.json({ error: 'FAQ not found' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update FAQ status';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
