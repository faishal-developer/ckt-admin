import { NextRequest, NextResponse } from "next/server";
import { getWalletTransactions } from "@/services/projectBuilderWalletService";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const status = (sp.get("status") ?? "all") as "all" | "pending" | "approved" | "rejected";
  const search = sp.get("search") ?? "";
  const data = getWalletTransactions({ status, search });
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
}
