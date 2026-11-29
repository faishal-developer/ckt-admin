import fs from "node:fs";
import path from "node:path";
import type { ReviewItem, ProductSummary } from "../components/reviews/types";

const REVIEWS_STORE_FILE = path.join(process.cwd(), ".data", "reviews.json");

export interface ReviewDiskSnapshot {
  reviews: ReviewItem[];
  products?: ProductSummary[];
}

export function syncReviewsFromDisk(
  reviews: ReviewItem[],
  products?: ProductSummary[]
): void {
  try {
    if (!fs.existsSync(REVIEWS_STORE_FILE)) return;
    const raw = fs.readFileSync(REVIEWS_STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<ReviewDiskSnapshot> | ReviewItem[];
    if (Array.isArray(parsed)) {
      reviews.splice(0, reviews.length, ...parsed);
      return;
    }
    if (Array.isArray(parsed?.reviews)) {
      reviews.splice(0, reviews.length, ...parsed.reviews);
    }
    if (products && Array.isArray(parsed?.products)) {
      products.splice(0, products.length, ...parsed.products);
    }
  } catch {
    // Safe fallback to initial seed
  }
}

export function persistReviewsToDisk(
  reviews: ReviewItem[],
  products?: ProductSummary[]
): void {
  try {
    fs.mkdirSync(path.dirname(REVIEWS_STORE_FILE), { recursive: true });
    fs.writeFileSync(
      REVIEWS_STORE_FILE,
      JSON.stringify({ reviews, products }, null, 2),
      "utf-8"
    );
  } catch {
    // Ignore if filesystem is read-only
  }
}

export function buildReviewsCsv(reviews: ReviewItem[]): string {
  const headers = [
    "Review ID",
    "Product Code",
    "Product Title",
    "SKU",
    "Price",
    "Stock",
    "Reviewer Name",
    "Rating",
    "Comment",
    "Admin Reply",
    "Status",
    "Is Admin Created",
    "Created At",
  ];
  const esc = (val: string | number | boolean | null | undefined) =>
    val === null || val === undefined ? '""' : `"${String(val).replace(/"/g, '""')}"`;

  const rows = reviews.map((r) => [
    esc(r.id),
    esc(r.product.code),
    esc(r.product.name),
    esc(r.product.sku),
    esc(r.product.price),
    esc(r.product.stock),
    esc(r.reviewerName),
    esc(r.rating),
    esc(r.comment),
    esc(r.adminReply || ""),
    esc(r.status),
    esc(r.isAdminCreated),
    esc(r.createdAt),
  ]);
  return [headers.join(","), ...rows.map((row) => row.join(","))].join("\r\n");
}
