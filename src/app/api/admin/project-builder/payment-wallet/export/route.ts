import { NextRequest, NextResponse } from "next/server";
import { exportWalletCsv, WalletSortOption } from "@/services/projectBuilderWalletService";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const tab = sp.get("tab") ?? "all";
  const search = sp.get("search") ?? "";
  const sort = (sp.get("sort") ?? "sn") as WalletSortOption;
  const csv = exportWalletCsv(tab, search, sort);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="payment-wallet-${tab}.csv"`,
    },
  });
}
