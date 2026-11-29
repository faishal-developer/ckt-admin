import { NextRequest } from "next/server";
import { getPublicSocialLinks } from "@/services/projectBuilderSocialService";
import { SocialPlacement } from "@/components/project-builder/types";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const slug = sp.get("slug");
  const placement = sp.get("placement") as SocialPlacement | null;
  const items = getPublicSocialLinks(slug, placement);
  return corsJson({ items });
}
