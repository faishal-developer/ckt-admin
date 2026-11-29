// admin/src/app/api/admin/reviews/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ReviewAdminService } from '@/services/reviewAdminService';
import { ReviewFormData } from '@/components/reviews/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const review = ReviewAdminService.getReviewById(id);

    if (!review) {
      return NextResponse.json(
        { success: false, message: `Review with ID "${id}" not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        review,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = (await request.json()) as Partial<ReviewFormData>;

    const updated = ReviewAdminService.updateReview(id, body);

    return NextResponse.json({
      success: true,
      message: 'Review updated successfully.',
      review: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = ReviewAdminService.deleteReview(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: `Review with ID "${id}" not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Review deleted successfully.',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}
