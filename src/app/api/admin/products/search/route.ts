// admin/src/app/api/admin/products/search/route.ts
import { NextRequest, NextResponse } from "next/server";
import { comboAdminService } from "@/services/comboAdminService";
import { TagAdminService } from "@/services/tagAdminService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const categoryId = searchParams.get("categoryId") || "";
    const tagId = searchParams.get("tagId") || "";
    const limit = searchParams.get("limit")
      ? parseInt(searchParams.get("limit")!, 10)
      : 20;

    if (tagId) {
      const taggedProducts = TagAdminService.searchProductsWithTags(q, tagId, limit);
      return NextResponse.json({
        success: true,
        data: taggedProducts,
      });
    }

    const products = comboAdminService.searchProducts(q, categoryId, limit);

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}
