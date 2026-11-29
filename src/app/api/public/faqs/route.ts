import { NextRequest } from "next/server";
import { faqAdminService } from "@/services/faqAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(request: NextRequest) {
  try {
    void request.nextUrl.searchParams;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const productId = searchParams.get("productId") || undefined;
    const productSlug = searchParams.get("productSlug") || undefined;
    const productName = searchParams.get("productName") || undefined;

    const result = faqAdminService.getPublicFaqs({ page, limit, productId, productSlug, productName });
    return corsJson(result);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch public FAQs";
    return corsJson({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body?.question || typeof body.question !== "string" || !body.question.trim()) {
      return corsJson({ error: "Question text is required." }, { status: 400 });
    }
    const created = faqAdminService.createPublicFaq({
      productId: typeof body.productId === "string" ? body.productId : undefined,
      productSlug: typeof body.productSlug === "string" ? body.productSlug : undefined,
      productName: typeof body.productName === "string" ? body.productName : undefined,
      askerName: typeof body.askerName === "string" ? body.askerName : "Storefront Customer",
      question: body.question,
    });
    return corsJson({ status: "success", data: created }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to submit question";
    return corsJson({ error: message }, { status: 400 });
  }
}
