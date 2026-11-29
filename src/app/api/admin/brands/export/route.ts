import { NextRequest, NextResponse } from 'next/server';
import { BrandAdminService } from '@/services/brandAdminService';
import { BrandStatusFilter, BrandSortOption } from '@/components/brands/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const status = (searchParams.get('status') as BrandStatusFilter) || 'all';
    const categoryId = searchParams.get('categoryId') || undefined;
    const sortBy = (searchParams.get('sortBy') as BrandSortOption) || 'newest';

    const csvData = BrandAdminService.getExportCsv({ search, status, categoryId, sortBy });

    return new NextResponse(csvData, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="brands-export-${Date.now()}.csv"`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to export brands' },
      { status: 500 }
    );
  }
}
