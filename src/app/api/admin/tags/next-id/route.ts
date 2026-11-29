import { NextResponse } from 'next/server';
import { TagAdminService } from '@/services/tagAdminService';

export async function GET() {
  try {
    const result = TagAdminService.getNextTagCode();
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to generate tag ID' },
      { status: 500 }
    );
  }
}
