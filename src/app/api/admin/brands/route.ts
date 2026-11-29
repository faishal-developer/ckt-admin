import { NextRequest, NextResponse } from 'next/server';
import { BrandAdminService } from '@/services/brandAdminService';
import { BrandStatusFilter, BrandSortOption } from '@/components/brands/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 10;
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const status = (searchParams.get('status') as BrandStatusFilter) || 'all';
    const categoryId = searchParams.get('categoryId') || undefined;
    const sortBy = (searchParams.get('sortBy') as BrandSortOption) || 'newest';
    const frontViewParam = searchParams.get('frontView');
    const frontView = frontViewParam !== null ? frontViewParam === 'true' : undefined;

    const response = BrandAdminService.getBrands({
      page,
      limit,
      search,
      status,
      categoryId,
      sortBy,
      frontView,
    });

    return NextResponse.json(response, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch brands' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = BrandAdminService.createBrand(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Brand created successfully',
        brand: created,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status || 400;
    const msg = error instanceof Error ? error.message : 'Failed to create brand';
    return NextResponse.json({ success: false, message: msg }, { status });
  }
}
