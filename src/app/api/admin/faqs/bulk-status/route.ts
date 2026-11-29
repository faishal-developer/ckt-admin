// admin/src/app/api/admin/faqs/bulk-status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { faqAdminService } from '@/services/faqAdminService';
import { FaqStatus } from '@/components/faqs/types';

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids, status } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: 'Array of FAQ IDs is required' }, { status: 400 });
    }

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 });
    }

    const count = faqAdminService.bulkUpdateStatus(ids, status as FaqStatus);

    return NextResponse.json({
      success: true,
      updatedCount: count,
      message: `Successfully updated ${count} FAQs to ${status}`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to bulk update FAQ status';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
