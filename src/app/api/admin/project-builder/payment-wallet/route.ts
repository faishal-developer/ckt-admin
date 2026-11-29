import { NextRequest, NextResponse } from "next/server";
import {
  createWalletAccount,
  getWalletAccounts,
  WalletSortOption,
  WalletTabFilter,
} from "@/services/projectBuilderWalletService";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const tab = (sp.get("tab") ?? "all") as WalletTabFilter;
  const search = sp.get("search") ?? "";
  const sort = (sp.get("sort") ?? "sn") as WalletSortOption;
  const providerKey = sp.get("providerKey") ?? "";
  const clientVisibleOnly = sp.get("clientVisibleOnly") === "true";
  const items = getWalletAccounts({ tab, search, sort, providerKey, clientVisibleOnly });
  return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.name || !body?.accountNumber) {
      return NextResponse.json(
        { error: "name and accountNumber are required" },
        { status: 400 }
      );
    }
    const created = createWalletAccount(body);
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create payment account" },
      { status: 400 }
    );
  }
}
