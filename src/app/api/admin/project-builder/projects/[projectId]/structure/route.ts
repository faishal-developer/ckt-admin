import { NextRequest, NextResponse } from "next/server";
import { getProjectStructure } from "@/services/projectBuilderService";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const structure = getProjectStructure(projectId);
  if (!structure) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json(structure);
}
