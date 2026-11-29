import { NextRequest, NextResponse } from "next/server";
import { verifyWalletTransaction } from "@/services/projectBuilderWalletService";
import { WalletTransactionStatus } from "@/components/project-builder/types";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { status, adminNote } = await req.json();
    if (!["APPROVED", "REJECTED", "PENDING"].includes(status)) {
      return NextResponse.json({ error: "Invalid verification status" }, { status: 400 });
    }
    const updated = verifyWalletTransaction(id, status as WalletTransactionStatus, adminNote);
    if (!updated) {
      return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    }
    return NextResponse.json({ item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to verify transaction" },
      { status: 400 }
    );
  }
}
