export type StockStatus = "in-stock" | "low-stock" | "stock-out";

export type StockMode = "all-product" | "category-base";

export interface StockProductItem {
  id: string;
  sn: number;
  pid: string; // e.g. "#P2026"
  name: string; // e.g. "Arduino UNO R3 (DIP) Made in Italy"
  description: string; // e.g. "Board with USB Cable ..."
  category: string; // e.g. "Category: Arduino, ESP & Raspberry Pi"
  sku: string; // e.g. "SKU: cpbddunor3italy  |  ESP & Pi"
  currentPrice: number; // e.g. 250
  originalPrice: number; // e.g. 300
  stock: number; // e.g. 11, 0, 26
  status: StockStatus;
  tSold: number; // e.g. 125
  isActive: boolean; // toggle switch state
}

export interface StockKpiStats {
  totalProducts: number;
  inactiveProducts: number;
  activeProducts: number;
  inStockCount: number;
  lowStockCount: number;
  stockOutCount: number;
}
