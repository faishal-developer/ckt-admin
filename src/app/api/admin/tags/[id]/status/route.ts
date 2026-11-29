import { NextRequest, NextResponse } from 'next/server';
import { TagAdminService } from '@/services/tagAdminService';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const field = body.field === 'frontView' ? 'frontView' : 'isActive';
    const updated = TagAdminService.toggleTagStatus(id, field);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Tag not found' }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      message: `Tag ${field} updated successfully`,
      tag: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update status' },
      { status: 400 }
    );
  }
}
