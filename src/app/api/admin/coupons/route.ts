import { NextRequest, NextResponse } from 'next/server';
import { CouponAdminService } from '@/services/couponAdminService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('q') || searchParams.get('search') || undefined;

    const coupons = CouponAdminService.getAllCoupons(search);
    return NextResponse.json(
      {
        success: true,
        coupons,
        total: coupons.length,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch coupons' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = CouponAdminService.createCoupon(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Coupon created successfully',
        coupon: created,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status || 400;
    const msg = error instanceof Error ? error.message : 'Failed to create coupon';
    return NextResponse.json(
      {
        success: false,
        message: msg,
      },
      { status }
    );
  }
}
