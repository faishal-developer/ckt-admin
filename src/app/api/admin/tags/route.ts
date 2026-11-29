import { NextRequest, NextResponse } from 'next/server';
import { TagAdminService } from '@/services/tagAdminService';
import { TagStatusFilter, TagSortOption } from '@/components/tags/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 10;
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const status = (searchParams.get('status') as TagStatusFilter) || 'all';
    const categoryId = searchParams.get('categoryId') || undefined;
    const sortBy = (searchParams.get('sortBy') as TagSortOption) || 'newest';
    const frontViewParam = searchParams.get('frontView');
    const frontView = frontViewParam !== null ? frontViewParam === 'true' : undefined;

    const response = TagAdminService.getTags({
      page,
      limit,
      search,
      status,
      categoryId,
      sortBy,
      frontView,
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch tags' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name?.trim()) {
      return NextResponse.json({ success: false, message: 'Tag Name is required' }, { status: 400 });
    }
    const created = TagAdminService.createTag(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Tag created successfully',
        tag: created,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Failed to create tag';
    return NextResponse.json({ success: false, message: msg }, { status: 400 });
  }
}
