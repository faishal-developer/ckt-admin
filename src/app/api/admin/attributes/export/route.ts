import { NextRequest, NextResponse } from 'next/server';
import { AttributeAdminService } from '@/services/attributeAdminService';
import { AttributeStatusFilter, AttributeSortOption } from '@/components/attributes/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const status = (searchParams.get('status') as AttributeStatusFilter) || 'all';
    const categoryId = searchParams.get('categoryId') || undefined;
    const sortBy = (searchParams.get('sortBy') as AttributeSortOption) || 'newest';

    const csvData = AttributeAdminService.exportAttributesCsv({
      search,
      status,
      categoryId,
      sortBy,
    });

    return new NextResponse(csvData, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="attributes_export_${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to export attributes' },
      { status: 500 }
    );
  }
}
