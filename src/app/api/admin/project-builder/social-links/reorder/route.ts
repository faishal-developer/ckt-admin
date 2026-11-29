import { NextRequest, NextResponse } from "next/server";
import { reorderSocialLinks } from "@/services/projectBuilderSocialService";

export async function PATCH(req: NextRequest) {
  try {
    const { items } = await req.json();
    if (!Array.isArray(items)) {
      return NextResponse.json({ error: "items array is required" }, { status: 400 });
    }
    const reordered = reorderSocialLinks(items);
    return NextResponse.json({ items: reordered });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to reorder social links" },
      { status: 400 }
    );
  }
}
