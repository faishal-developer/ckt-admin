import { NextRequest } from "next/server";
import { getPublicProjectTree } from "@/services/projectBuilderService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const data = getPublicProjectTree(slug);
  if (!data) {
    return corsJson({ error: "Project not found" }, { status: 404 });
  }
  return corsJson(data);
}
