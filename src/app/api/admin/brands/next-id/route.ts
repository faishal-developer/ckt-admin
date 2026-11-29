import { NextResponse } from 'next/server';
import { BrandAdminService } from '@/services/brandAdminService';

export async function GET() {
  try {
    const info = BrandAdminService.getNextBrandCode();
    return NextResponse.json(info);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve next brand ID' },
      { status: 500 }
    );
  }
}
