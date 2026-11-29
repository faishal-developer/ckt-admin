import { NextRequest, NextResponse } from "next/server";
import { upsertProjectStructure } from "@/services/projectBuilderService";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const structure = upsertProjectStructure(body);
    return NextResponse.json(structure, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save project structure" },
      { status: 400 }
    );
  }
}
