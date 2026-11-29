import { NextRequest } from "next/server";
import { CategoryAdminService } from "@/services/categoryAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  try {
    void req.nextUrl.searchParams;
    const navigationTree = CategoryAdminService.getStorefrontNavigation();
    return corsJson({ navigation: navigationTree });
  } catch (error) {
    return corsJson(
      { message: error instanceof Error ? error.message : "Failed to fetch storefront navigation" },
      { status: 500 }
    );
  }
}
