import { NextRequest, NextResponse } from 'next/server';
import { CategoryAdminService } from '@/services/categoryAdminService';
import { CategoryLevel } from '@/components/categories/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const levelParam = searchParams.get('level');
    const parentId = searchParams.get('parentId') || undefined;
    const search = searchParams.get('q') || searchParams.get('search') || undefined;
    const isActiveParam = searchParams.get('isActive');
    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');

    const level =
      levelParam !== null && levelParam !== undefined
        ? (parseInt(levelParam, 10) as CategoryLevel)
        : undefined;

    const isActive =
      isActiveParam !== null && isActiveParam !== undefined
        ? isActiveParam === 'true'
        : undefined;

    const page = pageParam ? parseInt(pageParam, 10) : undefined;
    const limit = limitParam ? parseInt(limitParam, 10) : undefined;

    const { categories, total } = CategoryAdminService.getAllCategories({
      level,
      parentId,
      search,
      isActive,
      page,
      limit,
    });

    return NextResponse.json(
      {
        success: true,
        categories,
        total,
        page: page || 1,
        limit: limit || total,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = CategoryAdminService.createCategory(body);
    return NextResponse.json(
      {
        success: true,
        message: 'Category created successfully',
        category: created,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to create category' },
      { status: 400 }
    );
  }
}
