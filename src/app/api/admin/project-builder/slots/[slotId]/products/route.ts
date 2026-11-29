import { NextRequest, NextResponse } from "next/server";
import { assignProductsToSlot, getSlotProducts } from "@/services/projectBuilderService";
import { ProjectProductStatusFilter } from "@/components/project-builder/types";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slotId: string }> }
) {
  const { slotId } = await context.params;
  const sp = req.nextUrl.searchParams;
  const search = sp.get("search") ?? "";
  const status = (sp.get("status") ?? "all") as ProjectProductStatusFilter;
  const page = Number(sp.get("page") ?? 1);
  const limit = Number(sp.get("limit") ?? 10);

  const data = getSlotProducts({ slotId, search, status, page, limit });
  return NextResponse.json(data);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slotId: string }> }
) {
  try {
    const { slotId } = await context.params;
    const { productIds } = await req.json();
    if (!Array.isArray(productIds)) {
      return NextResponse.json({ error: "productIds array is required" }, { status: 400 });
    }
    const added = assignProductsToSlot(slotId, productIds);
    return NextResponse.json({ added }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to assign products" },
      { status: 400 }
    );
  }
}
