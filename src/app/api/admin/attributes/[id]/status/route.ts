import { NextRequest, NextResponse } from 'next/server';
import { AttributeAdminService } from '@/services/attributeAdminService';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const field = body.field === 'frontView' ? 'frontView' : 'isActive';
    const updated = AttributeAdminService.toggleAttributeStatus(id, field);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Attribute not found' }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      message: `Attribute ${field} updated successfully`,
      attribute: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update status' },
      { status: 400 }
    );
  }
}
