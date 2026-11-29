import fs from "node:fs";
import path from "node:path";
import type { FaqItem, ProductSummary } from "@/components/faqs/types";

const FAQS_STORE_FILE = path.join(process.cwd(), ".data", "faqs.json");

export interface FaqDiskSnapshot {
  faqs: FaqItem[];
  products?: ProductSummary[];
}

export function syncFaqsFromDisk(faqs: FaqItem[], products?: ProductSummary[]): void {
  try {
    if (!fs.existsSync(FAQS_STORE_FILE)) return;
    const raw = fs.readFileSync(FAQS_STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<FaqDiskSnapshot> | FaqItem[];
    if (Array.isArray(parsed)) {
      faqs.splice(0, faqs.length, ...parsed);
      return;
    }
    if (Array.isArray(parsed?.faqs)) {
      faqs.splice(0, faqs.length, ...parsed.faqs);
    }
    if (products && Array.isArray(parsed?.products)) {
      products.splice(0, products.length, ...parsed.products);
    }
  } catch {
    // Safe fallback to initial seed
  }
}

export function persistFaqsToDisk(faqs: FaqItem[], products?: ProductSummary[]): void {
  try {
    fs.mkdirSync(path.dirname(FAQS_STORE_FILE), { recursive: true });
    fs.writeFileSync(
      FAQS_STORE_FILE,
      JSON.stringify({ faqs, products }, null, 2),
      "utf-8"
    );
  } catch {
    // Ignore if filesystem is read-only
  }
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
