// admin/src/app/api/admin/faqs/export/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { faqAdminService } from '@/services/faqAdminService';
import { FaqStatusFilter, FaqSortOption, QuestionVolumeFilter } from '@/components/faqs/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;
    const status = (searchParams.get('status') as FaqStatusFilter) || 'ALL';
    const productId = searchParams.get('productId') || undefined;
    const questionVolume = (searchParams.get('questionVolume') as QuestionVolumeFilter) || 'ALL';
    const sortBy = (searchParams.get('sortBy') as FaqSortOption) || 'NEWEST';

    const csvContent = faqAdminService.exportFaqsCsv({
      search,
      status,
      productId,
      questionVolume,
      sortBy,
    });

    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `faqs-export-${timestamp}.csv`;

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to export FAQs';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
