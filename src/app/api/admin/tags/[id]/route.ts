import { NextRequest, NextResponse } from 'next/server';
import { TagAdminService } from '@/services/tagAdminService';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = TagAdminService.getTagById(id);
    if (!item) {
      return NextResponse.json({ success: false, message: 'Tag not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, tag: item });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve tag' },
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
    const updated = TagAdminService.updateTag(id, body);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Tag not found' }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      message: 'Tag updated successfully',
      tag: updated,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update tag' },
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
    const success = TagAdminService.deleteTag(id);
    if (!success) {
      return NextResponse.json({ success: false, message: 'Tag not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Tag deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to delete tag' },
      { status: 400 }
    );
  }
}
