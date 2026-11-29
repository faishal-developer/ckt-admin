import { NextRequest, NextResponse } from 'next/server';
import { AttributeAdminService } from '@/services/attributeAdminService';
import { AttributeStatusFilter, AttributeSortOption } from '@/components/attributes/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 10;
    const search = searchParams.get('search') || searchParams.get('q') || undefined;
    const status = (searchParams.get('status') as AttributeStatusFilter) || 'all';
    const categoryId = searchParams.get('categoryId') || undefined;
    const sortBy = (searchParams.get('sortBy') as AttributeSortOption) || 'newest';
    const frontViewParam = searchParams.get('frontView');
    const frontView = frontViewParam !== null ? frontViewParam === 'true' : undefined;
    const includeGlobal = searchParams.get('includeGlobal') === 'true';

    const response = AttributeAdminService.getAttributes({
      page,
      limit,
      search,
      status,
      categoryId,
      sortBy,
      frontView,
      includeGlobal,
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch attributes' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.attributeSetName?.trim()) {
      return NextResponse.json({ success: false, message: 'Attribute Set Name is required' }, { status: 400 });
    }
    if (!body.attributeName?.trim()) {
      return NextResponse.json({ success: false, message: 'Attribute Name is required' }, { status: 400 });
    }
    const created = AttributeAdminService.createAttribute(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Attribute created successfully',
        attribute: created,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Failed to create attribute';
    return NextResponse.json({ success: false, message: msg }, { status: 400 });
  }
}
