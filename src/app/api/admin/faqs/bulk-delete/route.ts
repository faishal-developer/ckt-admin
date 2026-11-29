// admin/src/app/api/admin/faqs/bulk-delete/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { faqAdminService } from '@/services/faqAdminService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: 'Array of FAQ IDs is required' }, { status: 400 });
    }

    const count = faqAdminService.bulkDelete(ids);

    return NextResponse.json({
      success: true,
      deletedCount: count,
      message: `Successfully deleted ${count} FAQs`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to bulk delete FAQs';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
