import { NextResponse } from 'next/server';
import { AttributeAdminService } from '@/services/attributeAdminService';

export async function GET() {
  try {
    const names = AttributeAdminService.getDistinctAttributeNames();
    return NextResponse.json({ success: true, data: names });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch attribute names' },
      { status: 500 }
    );
  }
}
