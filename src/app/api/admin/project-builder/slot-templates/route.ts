import { NextResponse } from "next/server";
import { getSlotTemplates } from "@/services/projectBuilderService";

export async function GET() {
  const templates = getSlotTemplates();
  return NextResponse.json({ templates });
}
