import { NextRequest, NextResponse } from 'next/server';
import { TagAdminService } from '@/services/tagAdminService';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 8;

    const similar = TagAdminService.getSimilarProducts(id, limit);
    return NextResponse.json({
      success: true,
      productId: id,
      count: similar.length,
      data: similar,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve similar products' },
      { status: 500 }
    );
  }
}
