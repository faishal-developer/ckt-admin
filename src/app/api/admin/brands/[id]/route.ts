import { NextRequest, NextResponse } from 'next/server';
import { BrandAdminService } from '@/services/brandAdminService';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = BrandAdminService.getBrandById(id);
    if (!item) {
      return NextResponse.json({ success: false, message: 'Brand not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, brand: item });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve brand' },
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
    const updated = BrandAdminService.updateBrand(id, body);
    return NextResponse.json({
      success: true,
      message: 'Brand updated successfully',
      brand: updated,
    });
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status || 400;
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update brand' },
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
    const result = BrandAdminService.deleteBrand(id);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to delete brand' },
      { status: 400 }
    );
  }
}
