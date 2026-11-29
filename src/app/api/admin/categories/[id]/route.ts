import { NextRequest, NextResponse } from 'next/server';
import { CategoryAdminService } from '@/services/categoryAdminService';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = CategoryAdminService.getCategoryById(id);
    if (!item) {
      return NextResponse.json({ success: false, message: 'Category not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, category: item });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to retrieve category' },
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
    const updated = CategoryAdminService.updateCategory(id, body);
    return NextResponse.json({
      success: true,
      message: 'Category updated successfully',
      category: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to update category' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    let reassignTo = searchParams.get('reassignToCategoryId') || undefined;

    // Check optional JSON body if passed
    if (!reassignTo) {
      try {
        const body = await req.json();
        if (body?.reassignToCategoryId) {
          reassignTo = body.reassignToCategoryId;
        }
      } catch {
        // Body is optional
      }
    }

    const result = CategoryAdminService.deleteCategory(id, reassignTo);

    if (!result.success && result.requiresReassignment) {
      return NextResponse.json(result, { status: 409 });
    }

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to delete category' },
      { status: 400 }
    );
  }
}
