import { NextRequest } from "next/server";
import { CouponAdminService } from "@/services/couponAdminService";
import { CouponEvaluationRequest } from "@/components/coupon/types";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function POST(req: NextRequest) {
  try {
    const body: CouponEvaluationRequest = await req.json();
    if (!body?.couponCode) {
      return corsJson({ isValid: false, message: "Coupon code is required." }, { status: 400 });
    }
    if (!Array.isArray(body?.items)) {
      return corsJson({ isValid: false, message: "Cart items array is required." }, { status: 400 });
    }
    const result = CouponAdminService.validateAndCalculateCoupon(body);
    return corsJson({ status: "success", data: result });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Coupon validation failed";
    return corsJson({ error: message }, { status: 400 });
  }
}
