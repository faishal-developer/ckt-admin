import { NextRequest, NextResponse } from "next/server";
import { bulkActionWalletAccounts } from "@/services/projectBuilderWalletService";

export async function POST(req: NextRequest) {
  try {
    const { ids, action } = await req.json();
    if (!Array.isArray(ids) || !["activate", "deactivate", "delete"].includes(action)) {
      return NextResponse.json({ error: "Invalid bulk action payload" }, { status: 400 });
    }
    const affectedCount = bulkActionWalletAccounts(ids, action);
    return NextResponse.json({ affectedCount });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Bulk action failed" },
      { status: 400 }
    );
  }
}
