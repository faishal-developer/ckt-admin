import { NextRequest } from "next/server";
import { createPublicPaymentSubmission } from "@/services/projectBuilderWalletService";
import { checkMaintenanceGuard } from "@/services/maintenanceService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function POST(req: NextRequest) {
  const blocked = checkMaintenanceGuard(req);
  if (blocked) return blocked;
  try {
    const body = await req.json();
    if (!body?.walletAccountId || !body?.transactionId || !body?.senderAccountNumber) {
      return corsJson(
        { error: "walletAccountId, senderAccountNumber, and transactionId are required" },
        { status: 400 }
      );
    }
    const created = createPublicPaymentSubmission(body);
    return corsJson({ submission: created }, { status: 201 });
  } catch (err) {
    return corsJson(
      { error: err instanceof Error ? err.message : "Submission failed" },
      { status: 400 }
    );
  }
}
