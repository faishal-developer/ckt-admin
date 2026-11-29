// admin/src/app/api/admin/reviews/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ReviewAdminService } from '@/services/reviewAdminService';
import {
  ReviewStatusFilter,
  RatingSecondaryFilter,
  ReviewSortOption,
  ReviewFormData,
} from '@/components/reviews/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    if (searchParams.get('catalog') === 'true') {
      const products = ReviewAdminService.getCatalogProducts();
      return NextResponse.json(
        {
          success: true,
          products,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 10;
    const search = searchParams.get('search') || '';
    const status = (searchParams.get('status') as ReviewStatusFilter) || 'ALL';
    const ratingSecondaryFilter = (searchParams.get('ratingFilter') as RatingSecondaryFilter) || 'ALL';
    const sortBy = (searchParams.get('sortBy') as ReviewSortOption) || 'NEWEST';

    const response = ReviewAdminService.getReviews({
      page,
      limit,
      search,
      status,
      ratingSecondaryFilter,
      sortBy,
    });

    return NextResponse.json(response, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ReviewFormData;

    if (!body.productId) {
      return NextResponse.json(
        { success: false, message: 'Product selection is required.' },
        { status: 400 }
      );
    }

    if (!body.reviewerName || !body.reviewerName.trim()) {
      return NextResponse.json(
        { success: false, message: 'Reviewer name is required.' },
        { status: 400 }
      );
    }

    if (!body.rating || body.rating < 1 || body.rating > 5) {
      return NextResponse.json(
        { success: false, message: 'Rating must be an integer between 1 and 5.' },
        { status: 400 }
      );
    }

    if (!body.comment || !body.comment.trim()) {
      return NextResponse.json(
        { success: false, message: 'Review comment is required.' },
        { status: 400 }
      );
    }

    const created = ReviewAdminService.createReview(body);

    return NextResponse.json(
      {
        success: true,
        message: 'Review created successfully.',
        review: created,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 400 }
    );
  }
}
