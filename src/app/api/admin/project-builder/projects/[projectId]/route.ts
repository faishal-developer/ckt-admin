import { NextRequest, NextResponse } from "next/server";
import { deleteProject } from "@/services/projectBuilderService";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const deleted = deleteProject(projectId);
  if (!deleted) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
