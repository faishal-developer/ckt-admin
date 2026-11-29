import { NextRequest } from "next/server";
import { BrandAdminService } from "@/services/brandAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  try {
    void req.nextUrl.searchParams;
    const result = BrandAdminService.getBrands({
      status: "active",
      frontView: true,
      limit: 100,
    });
    return corsJson({ status: "success", data: result.data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch public brands";
    return corsJson({ error: message }, { status: 500 });
  }
}
