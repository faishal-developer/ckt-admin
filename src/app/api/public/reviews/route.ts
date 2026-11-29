import { NextRequest } from "next/server";
import { ReviewAdminService } from "@/services/reviewAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  try {
    void req.nextUrl.searchParams;
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId") || undefined;
    const productSlug = searchParams.get("productSlug") || undefined;
    const productName = searchParams.get("productName") || undefined;
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "50", 10);

    const result = ReviewAdminService.getReviews({
      page,
      limit,
      status: "APPROVED",
      sortBy: "NEWEST",
      productId,
      productSlug,
      productName,
    });

    return corsJson({
      status: "success",
      data: {
        reviews: result.reviews,
        total: result.meta.total,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch public reviews";
    return corsJson({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.reviewerName || typeof body.reviewerName !== "string" || !body.reviewerName.trim()) {
      return corsJson({ error: "Reviewer name is required." }, { status: 400 });
    }
    if (!body?.comment || typeof body.comment !== "string" || !body.comment.trim()) {
      return corsJson({ error: "Review comment is required." }, { status: 400 });
    }
    const created = ReviewAdminService.createPublicReview({
      productId: typeof body.productId === "string" ? body.productId : "general-product",
      productSlug: typeof body.productSlug === "string" ? body.productSlug : undefined,
      productName: typeof body.productName === "string" ? body.productName : undefined,
      reviewerName: body.reviewerName,
      rating: Number(body.rating) || 5,
      comment: body.comment,
    });
    return corsJson({ status: "success", data: created }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to submit review";
    return corsJson({ error: message }, { status: 400 });
  }
}
