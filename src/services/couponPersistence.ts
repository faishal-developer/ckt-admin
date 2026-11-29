import fs from "node:fs";
import path from "node:path";
import type { CouponRecord } from "../components/coupon/types";

export const INITIAL_COUPONS: CouponRecord[] = [
  {
    id: "cpn-001",
    code: "SAVE20",
    displayName: "Special 20% Off Maker Discount",
    offerType: "PERCENTAGE",
    discountValue: 20,
    startDate: "2026-01-01T00:00:00Z",
    endDate: "2026-12-31T23:59:59Z",
    thumbnailUrl: "/images/coupons/save20.png",
    isActive: true,
    minSpend: 500,
    maxSpend: 10000,
    totalCoupons: 1000,
    usedCount: 142,
    remainingCoupons: 858,
    perCustomerLimit: 2,
    includedProductIds: [],
    includedCategoryIds: [],
    excludedProductIds: [],
    excludedCategoryIds: [],
    createdAt: "2026-01-01T10:00:00Z",
    updatedAt: "2026-02-15T12:00:00Z",
  },
  {
    id: "cpn-002",
    code: "EID2026",
    displayName: "Eid Festival 150 Tk Off",
    offerType: "FIXED_AMOUNT",
    discountValue: 150,
    startDate: "2026-03-01T00:00:00Z",
    endDate: "2026-05-30T23:59:59Z",
    thumbnailUrl: "/images/coupons/eid.png",
    isActive: true,
    minSpend: 1000,
    maxSpend: null,
    totalCoupons: 500,
    usedCount: 78,
    remainingCoupons: 422,
    perCustomerLimit: 1,
    includedProductIds: [],
    includedCategoryIds: [],
    excludedProductIds: [],
    excludedCategoryIds: [],
    createdAt: "2026-03-01T09:00:00Z",
    updatedAt: "2026-03-10T14:00:00Z",
  },
  {
    id: "cpn-003",
    code: "ARDUINO50",
    displayName: "Arduino & Microcontrollers 50 Tk Off",
    offerType: "FIXED_AMOUNT",
    discountValue: 50,
    startDate: "2026-01-15T00:00:00Z",
    endDate: "2026-11-30T23:59:59Z",
    thumbnailUrl: null,
    isActive: true,
    minSpend: 300,
    maxSpend: 5000,
    totalCoupons: null,
    usedCount: 310,
    remainingCoupons: null,
    perCustomerLimit: 5,
    includedProductIds: [],
    includedCategoryIds: ["cat-001", "sub-001"],
    excludedProductIds: [],
    excludedCategoryIds: [],
    createdAt: "2026-01-15T11:00:00Z",
    updatedAt: "2026-02-01T16:00:00Z",
  },
];

export interface CouponDiskSnapshot {
  coupons: CouponRecord[];
  usages: Record<string, string[]>;
}

const COUPONS_STORE_FILE = path.join(process.cwd(), ".data", "coupons.json");

export function syncCouponsFromDisk(
  coupons: CouponRecord[],
  usages: Record<string, string[]>
): void {
  try {
    if (!fs.existsSync(COUPONS_STORE_FILE)) return;
    const raw = fs.readFileSync(COUPONS_STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CouponDiskSnapshot> | CouponRecord[];
    if (Array.isArray(parsed)) {
      coupons.splice(0, coupons.length, ...parsed);
      return;
    }
    if (Array.isArray(parsed?.coupons)) {
      coupons.splice(0, coupons.length, ...parsed.coupons);
    }
    if (parsed?.usages && typeof parsed.usages === "object") {
      Object.keys(usages).forEach((k) => delete usages[k]);
      Object.assign(usages, parsed.usages);
    }
  } catch {
    // Safe fallback to in-memory seed
  }
}

export function persistCouponsToDisk(
  coupons: CouponRecord[],
  usages: Record<string, string[]>
): void {
  try {
    fs.mkdirSync(path.dirname(COUPONS_STORE_FILE), { recursive: true });
    fs.writeFileSync(
      COUPONS_STORE_FILE,
      JSON.stringify({ coupons, usages }, null, 2),
      "utf-8"
    );
  } catch {
    // Ignore if filesystem is read-only
  }
}
