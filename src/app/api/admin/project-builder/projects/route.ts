import { NextRequest, NextResponse } from "next/server";
import { getProjects } from "@/services/projectBuilderService";

export async function GET(req: NextRequest) {
  void req.nextUrl.searchParams;
  const projects = getProjects(true);
  return NextResponse.json({ projects }, { headers: { "Cache-Control": "no-store" } });
}
