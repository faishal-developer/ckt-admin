import { NextRequest } from "next/server";
import { createSharedBuild } from "@/services/projectBuilderService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const projectKey = body?.projectId || body?.projectSlug;
    const saved = createSharedBuild(
      projectKey,
      Array.isArray(body?.selections) ? body.selections : []
    );
    if (!saved) {
      return corsJson({ error: "Project not found" }, { status: 404 });
    }
    return corsJson({ build: saved }, { status: 201 });
  } catch (err) {
    return corsJson(
      { error: err instanceof Error ? err.message : "Failed to save build" },
      { status: 400 }
    );
  }
}
