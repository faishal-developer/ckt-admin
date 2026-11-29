import { NextRequest, NextResponse } from "next/server";
import { updateProjectFrontConfig } from "@/services/projectBuilderService";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await context.params;
    const body = await req.json();
    const updated = updateProjectFrontConfig(projectId, body);
    if (!updated) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ project: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update front config" },
      { status: 400 }
    );
  }
}
