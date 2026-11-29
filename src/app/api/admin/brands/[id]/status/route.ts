import { NextRequest, NextResponse } from 'next/server';
import { BrandAdminService } from '@/services/brandAdminService';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const field = body.field === 'frontView' ? 'frontView' : 'isActive';
    const updated = BrandAdminService.toggleStatus(id, field);
    return NextResponse.json({
      success: true,
      message: `Brand ${field} updated successfully`,
      brand: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to toggle brand status' },
      { status: 400 }
    );
  }
}
