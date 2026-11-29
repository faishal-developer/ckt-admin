import { NextRequest, NextResponse } from 'next/server';
import { CouponAdminService } from '@/services/couponAdminService';
import { CouponEvaluationRequest } from '@/components/coupon/types';

export async function POST(req: NextRequest) {
  try {
    const body: CouponEvaluationRequest = await req.json();
    if (!body.couponCode) {
      return NextResponse.json(
        { isValid: false, message: 'Coupon code is required.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items)) {
      return NextResponse.json(
        { isValid: false, message: 'Cart items array is required.' },
        { status: 400 }
      );
    }

    const evaluation = CouponAdminService.validateAndCalculateCoupon(body);
    return NextResponse.json(evaluation);
  } catch (error) {
    return NextResponse.json(
      {
        isValid: false,
        message: error instanceof Error ? error.message : 'Coupon evaluation error',
      },
      { status: 500 }
    );
  }
}
