import { NextRequest, NextResponse } from 'next/server';
import { CategoryAdminService } from '@/services/categoryAdminService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const isActiveParam = searchParams.get('isActive');
    const isActive =
      isActiveParam !== null && isActiveParam !== undefined
        ? isActiveParam === 'true'
        : undefined;

    const tree = CategoryAdminService.getHierarchyTree({ search, isActive });
    return NextResponse.json({ success: true, tree }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch hierarchy tree' },
      { status: 500 }
    );
  }
}
