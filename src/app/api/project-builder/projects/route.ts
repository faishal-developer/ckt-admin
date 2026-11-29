import { NextRequest } from "next/server";
import { getProjects } from "@/services/projectBuilderService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  void req.nextUrl.searchParams;
  const projects = getProjects(false);
  return corsJson({ projects });
}
