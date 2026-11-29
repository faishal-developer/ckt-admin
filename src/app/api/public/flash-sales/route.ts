import { NextRequest } from "next/server";
import { FlashSaleAdminService } from "@/services/flashSaleAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  try {
    void req.nextUrl.searchParams;
    const all = FlashSaleAdminService.getAllFlashSales();
    const now = Date.now();
    const active = all.find(
      (fs) =>
        fs.isActive &&
        (!fs.startDate || new Date(fs.startDate).getTime() <= now) &&
        (!fs.endDate || new Date(fs.endDate).getTime() >= now)
    );

    return corsJson({
      status: "success",
      data: active || null,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch active flash sale";
    return corsJson({ error: message }, { status: 500 });
  }
}
