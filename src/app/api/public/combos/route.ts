import { NextRequest } from "next/server";
import { comboAdminService } from "@/services/comboAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  try {
    void req.nextUrl.searchParams;
    const combos = comboAdminService.listPublicCombos(100);
    return corsJson({ status: "success", data: combos });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch public combos";
    return corsJson({ error: message }, { status: 500 });
  }
}
