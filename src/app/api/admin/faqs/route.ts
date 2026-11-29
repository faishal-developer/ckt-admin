// admin/src/app/api/admin/faqs/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { faqAdminService } from '@/services/faqAdminService';
import { FaqStatusFilter, FaqSortOption, QuestionVolumeFilter } from '@/components/faqs/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const search = searchParams.get('search') || undefined;
    const status = (searchParams.get('status') as FaqStatusFilter) || 'ALL';
    const productId = searchParams.get('productId') || undefined;
    const questionVolume = (searchParams.get('questionVolume') as QuestionVolumeFilter) || 'ALL';
    const sortBy = (searchParams.get('sortBy') as FaqSortOption) || 'NEWEST';

    const result = faqAdminService.getFaqs({
      page,
      limit,
      search,
      status,
      productId,
      questionVolume,
      sortBy,
    });

    return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.question || !body.question.trim()) {
      return NextResponse.json({ error: 'Question text is required.' }, { status: 400 });
    }

    const created = faqAdminService.createFaq({
      productId: body.productId || null,
      askerName: body.askerName || 'Admin',
      askerAvatar: body.askerAvatar || undefined,
      source: body.source || 'ADMIN',
      question: body.question,
      answer: body.answer || undefined,
      status: body.status || undefined,
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create FAQ';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
