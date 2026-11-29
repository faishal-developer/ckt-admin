import { NextRequest, NextResponse } from "next/server";
import { reorderSlotProducts } from "@/services/projectBuilderService";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ slotId: string }> }
) {
  try {
    const { slotId } = await context.params;
    const { items } = await req.json();
    if (!Array.isArray(items)) {
      return NextResponse.json({ error: "items array is required" }, { status: 400 });
    }
    const reordered = reorderSlotProducts(slotId, items);
    return NextResponse.json({ items: reordered });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to reorder" },
      { status: 400 }
    );
  }
}
