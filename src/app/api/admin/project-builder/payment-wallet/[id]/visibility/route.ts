import { NextRequest, NextResponse } from "next/server";
import { toggleWalletVisibility } from "@/services/projectBuilderWalletService";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const updated = toggleWalletVisibility(id, {
      isActive: body.isActive,
      showOnClient: body.showOnClient,
    });
    if (!updated) {
      return NextResponse.json({ error: "Payment option not found" }, { status: 404 });
    }
    return NextResponse.json({ item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to toggle visibility" },
      { status: 400 }
    );
  }
}
