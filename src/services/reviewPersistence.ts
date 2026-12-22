import type { ReviewItem, ProductSummary } from "../components/reviews/types";

export function syncReviewsFromDisk(
  _reviews: ReviewItem[],
  _products?: ProductSummary[]
): void {
  void _reviews;
  void _products;
}

export function persistReviewsToDisk(
  _reviews: ReviewItem[],
  _products?: ProductSummary[]
): void {
  void _reviews;
  void _products;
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
