import { NextResponse } from 'next/server';
import { AttributeAdminService } from '@/services/attributeAdminService';

export async function GET() {
  try {
    const result = AttributeAdminService.getNextAttributeCode();
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to generate attribute ID' },
      { status: 500 }
    );
  }
}
