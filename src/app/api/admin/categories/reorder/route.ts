import { NextRequest, NextResponse } from 'next/server';
import { CategoryAdminService } from '@/services/categoryAdminService';

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.items || !Array.isArray(body.items)) {
      return NextResponse.json(
        { success: false, message: 'Invalid payload: items array required.' },
        { status: 400 }
      );
    }

    CategoryAdminService.reorderCategories(body.items);
    return NextResponse.json({
      success: true,
      message: 'Categories reordered successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to reorder categories' },
      { status: 400 }
    );
  }
}
