// admin/src/app/api/admin/combos/route.ts
import { NextRequest, NextResponse } from "next/server";
import { comboAdminService } from "@/services/comboAdminService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || undefined;
    const status = searchParams.get("status") || undefined;
    const page = searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1;
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 10;

    const result = comboAdminService.listCombos({ search, status, page, limit });

    return NextResponse.json(
      {
        success: true,
        data: result,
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || typeof body.title !== "string" || body.title.trim().length < 3) {
      return NextResponse.json(
        { success: false, message: "Combo title must be at least 3 characters." },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { success: false, message: "At least one product item is required." },
        { status: 400 }
      );
    }

    const created = comboAdminService.createCombo({
      title: body.title,
      status: body.status || "DRAFT",
      discountType: body.discountType || "FLAT",
      discountValue: Math.max(0, Number(body.discountValue) || 0),
      items: body.items,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Combo package created successfully.",
        data: created,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 400 }
    );
  }
}
