import { NextRequest } from "next/server";
import { getSharedBuild } from "@/services/projectBuilderService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ shareCode: string }> }
) {
  const { shareCode } = await context.params;
  const build = getSharedBuild(shareCode);
  if (!build) {
    return corsJson({ error: "Shared build not found" }, { status: 404 });
  }
  return corsJson({ build });
}
