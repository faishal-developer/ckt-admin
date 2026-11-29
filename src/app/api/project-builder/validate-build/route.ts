import { NextRequest } from "next/server";
import { validatePublicBuild } from "@/services/projectBuilderService";
import { checkMaintenanceGuard } from "@/services/maintenanceService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function POST(req: NextRequest) {
  const blocked = checkMaintenanceGuard(req);
  if (blocked) return blocked;
  try {
    const { projectId, selections } = await req.json();
    const result = validatePublicBuild(projectId, Array.isArray(selections) ? selections : []);
    if (!result) {
      return corsJson({ error: "Project not found" }, { status: 404 });
    }
    return corsJson(result);
  } catch (err) {
    return corsJson(
      { error: err instanceof Error ? err.message : "Validation failed" },
      { status: 400 }
    );
  }
}
