import { NextRequest, NextResponse } from 'next/server';
import { FlashSaleAdminService } from '@/services/flashSaleAdminService';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = FlashSaleAdminService.getFlashSaleById(id);
    if (!item) {
      return NextResponse.json({ success: false, message: 'Flash sale not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, flashSale: item });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve flash sale' },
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
    const updated = FlashSaleAdminService.updateFlashSale(id, body);
    return NextResponse.json({
      success: true,
      message: 'Flash sale campaign updated successfully',
      flashSale: updated,
    });
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status || 400;
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update flash sale' },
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
    const result = FlashSaleAdminService.deleteFlashSale(id);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to delete flash sale' },
      { status: 400 }
    );
  }
}
