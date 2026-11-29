// admin/src/app/api/admin/reviews/[id]/status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ReviewAdminService } from '@/services/reviewAdminService';
import { ReviewStatus } from '@/components/reviews/types';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = (await request.json()) as { status: ReviewStatus };

    const validStatuses: ReviewStatus[] = [
      'PENDING',
      'APPROVED',
      'REJECTED',
      'ON_HOLD',
      'CANCELLED',
    ];

    if (!body.status || !validStatuses.includes(body.status)) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const updated = ReviewAdminService.updateReviewStatus(id, body.status);

    return NextResponse.json({
      success: true,
      message: `Review status updated to ${body.status}.`,
      review: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 400 }
    );
  }
}
