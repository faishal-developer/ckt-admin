import { NextRequest, NextResponse } from "next/server";
import { getCatalogProducts } from "@/services/projectBuilderService";

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get("search") ?? "";
  const products = getCatalogProducts(search);
  return NextResponse.json({ products });
}
