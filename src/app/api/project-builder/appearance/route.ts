import { NextRequest } from "next/server";
import { getPublicAppearanceConfig } from "@/services/projectBuilderPublicService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  const config = getPublicAppearanceConfig(slug);
  return corsJson(config);
}
