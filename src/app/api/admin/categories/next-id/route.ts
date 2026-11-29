import { NextResponse } from 'next/server';
import { CategoryAdminService } from '@/services/categoryAdminService';

export async function GET() {
  try {
    const nextCode = CategoryAdminService.getNextCategoryCode();
    return NextResponse.json({ nextCode });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to generate category code' },
      { status: 500 }
    );
  }
}
