import { NextRequest, NextResponse } from 'next/server';
import { FlashSaleAdminService } from '@/services/flashSaleAdminService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, categoryId, originalPrice, currentPrice } = body;

    if (originalPrice === undefined || currentPrice === undefined) {
      return NextResponse.json(
        { success: false, message: 'originalPrice and currentPrice are required' },
        { status: 400 }
      );
    }

    const pricing = FlashSaleAdminService.calculateStackedPricing({
      productId: productId || '',
      originalPrice: Number(originalPrice),
      currentPrice: Number(currentPrice),
      categoryId: categoryId || undefined,
    });

    return NextResponse.json({
      success: true,
      pricing,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Pricing resolution failed' },
      { status: 500 }
    );
  }
}
