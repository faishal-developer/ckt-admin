// admin/src/app/api/admin/reviews/export/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ReviewAdminService } from '@/services/reviewAdminService';
import {
  ReviewStatusFilter,
  RatingSecondaryFilter,
  ReviewSortOption,
} from '@/components/reviews/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = (searchParams.get('status') as ReviewStatusFilter) || 'ALL';
    const ratingSecondaryFilter = (searchParams.get('ratingFilter') as RatingSecondaryFilter) || 'ALL';
    const sortBy = (searchParams.get('sortBy') as ReviewSortOption) || 'NEWEST';

    const csvContent = ReviewAdminService.exportCsv({
      search,
      status,
      ratingSecondaryFilter,
      sortBy,
    });

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="product-reviews-export.csv"',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}
