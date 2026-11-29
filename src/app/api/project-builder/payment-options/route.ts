import { NextRequest } from "next/server";
import { getClientVisiblePaymentOptions } from "@/services/projectBuilderWalletService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const amountParam = sp.get("amount");
  const amount = amountParam !== null && amountParam !== "" ? Number(amountParam) : null;
  const projectId = sp.get("projectId") || null;

  const items = getClientVisiblePaymentOptions({ amount, projectId });
  return corsJson({ items });
}
