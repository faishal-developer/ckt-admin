import { NextRequest, NextResponse } from "next/server";
import { bulkRemoveSlotProducts } from "@/services/projectBuilderService";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slotId: string }> }
) {
  try {
    const { slotId } = await context.params;
    const { ids } = await req.json();
    if (!Array.isArray(ids)) {
      return NextResponse.json({ error: "ids array is required" }, { status: 400 });
    }
    const removedCount = bulkRemoveSlotProducts(slotId, ids);
    return NextResponse.json({ removedCount });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to remove products" },
      { status: 400 }
    );
  }
}
