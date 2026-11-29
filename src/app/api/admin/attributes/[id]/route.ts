import { NextRequest, NextResponse } from 'next/server';
import { AttributeAdminService } from '@/services/attributeAdminService';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = AttributeAdminService.getAttributeById(id);
    if (!item) {
      return NextResponse.json({ success: false, message: 'Attribute not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, attribute: item });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve attribute' },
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
    const updated = AttributeAdminService.updateAttribute(id, body);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Attribute not found' }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      message: 'Attribute updated successfully',
      attribute: updated,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update attribute' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const success = AttributeAdminService.deleteAttribute(id);
    if (!success) {
      return NextResponse.json({ success: false, message: 'Attribute not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Attribute deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to delete attribute' },
      { status: 400 }
    );
  }
}
