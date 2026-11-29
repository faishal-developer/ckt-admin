import { NextRequest, NextResponse } from 'next/server';
import { FlashSaleAdminService } from '@/services/flashSaleAdminService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('q') || searchParams.get('search') || undefined;

    const flashSales = FlashSaleAdminService.getAllFlashSales(search);
    return NextResponse.json(
      {
        success: true,
        flashSales,
        total: flashSales.length,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch flash sales' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = FlashSaleAdminService.createFlashSale(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Flash sale campaign created successfully',
        flashSale: created,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status || 400;
    const msg = error instanceof Error ? error.message : 'Failed to create flash sale campaign';
    return NextResponse.json(
      {
        success: false,
        message: msg,
      },
      { status }
    );
  }
}
