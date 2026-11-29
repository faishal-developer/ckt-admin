// admin/src/app/api/admin/combos/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { comboAdminService } from "@/services/comboAdminService";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const combo = comboAdminService.getComboById(id);

    if (!combo) {
      return NextResponse.json(
        { success: false, message: "Combo not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: combo,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updated = comboAdminService.updateCombo(id, body);

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Combo not found or could not be updated." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Combo updated successfully.",
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const deleted = comboAdminService.deleteCombo(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Combo not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Combo archived successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    );
  }
}
