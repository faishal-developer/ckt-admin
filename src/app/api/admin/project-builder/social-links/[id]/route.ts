import { NextRequest, NextResponse } from "next/server";
import { deleteSocialLink, updateSocialLink } from "@/services/projectBuilderSocialService";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const updated = updateSocialLink(id, body);
    if (!updated) {
      return NextResponse.json({ error: "Social link not found" }, { status: 404 });
    }
    return NextResponse.json({ item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update social link" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const removed = deleteSocialLink(id);
  if (!removed) {
    return NextResponse.json({ error: "Social link not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
