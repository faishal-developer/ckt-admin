import { NextRequest, NextResponse } from 'next/server';
import { CouponAdminService } from '@/services/couponAdminService';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = CouponAdminService.getCouponById(id);
    if (!item) {
      return NextResponse.json({ success: false, message: 'Coupon not found' }, { status: 404 });
    }
    return NextResponse.json(
      { success: true, coupon: item },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve coupon' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = CouponAdminService.updateCoupon(id, body);
    return NextResponse.json({
      success: true,
      message: 'Coupon updated successfully',
      coupon: updated,
    });
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status || 400;
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update coupon' },
      { status }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const result = CouponAdminService.deleteCoupon(id);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to delete coupon' },
      { status: 400 }
    );
  }
}
