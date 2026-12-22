import type { FaqItem, ProductSummary } from "@/components/faqs/types";

export function syncFaqsFromDisk(_faqs: FaqItem[], _products?: ProductSummary[]): void {
  void _faqs;
  void _products;
}

export function persistFaqsToDisk(_faqs: FaqItem[], _products?: ProductSummary[]): void {
  void _faqs;
  void _products;
}

export function buildFaqsCsv(items: FaqItem[]): string {
  const headers = [
    "SN",
    "Question ID",
    "Product Code",
    "Product Name",
    "SKU",
    "Source",
    "Asker Name",
    "Question",
    "Answer",
    "Status",
    "Is Published",
    "Created At",
    "Answered At",
  ];
  const esc = (val: string | number | null | undefined): string =>
    val === null || val === undefined ? '""' : `"${String(val).replace(/"/g, '""')}"`;

  const rows = items.map((item, index) =>
    [
      index + 1,
      esc(item.id),
      esc(item.product?.code || "N/A"),
      esc(item.product?.name || "General Store FAQ"),
      esc(item.product?.sku || "N/A"),
      esc(item.source),
      esc(item.askerName),
      esc(item.question),
      esc(item.answer || "No reply yet"),
      esc(item.status),
      esc(item.isPublished ? "YES" : "NO"),
      esc(item.createdAt),
      esc(item.answeredAt || "N/A"),
    ].join(",")
  );
  return [headers.join(","), ...rows].join("\r\n");
}
