import fs from 'node:fs';
import path from 'node:path';
import { FlashSaleRecord } from '../components/flash-sale/types';

const FLASH_SALES_STORE_FILE = path.join(process.cwd(), '.data', 'flash-sales.json');

export function syncFlashSalesFromDisk(store: FlashSaleRecord[]): FlashSaleRecord[] {
  try {
    if (!fs.existsSync(FLASH_SALES_STORE_FILE)) return store;
    const raw = fs.readFileSync(FLASH_SALES_STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      store.splice(0, store.length, ...parsed);
    }
  } catch {
    // Safe fallback to in-memory seed
  }
  return store;
}

export function persistFlashSalesToDisk(store: FlashSaleRecord[]): void {
  try {
    fs.mkdirSync(path.dirname(FLASH_SALES_STORE_FILE), { recursive: true });
    fs.writeFileSync(FLASH_SALES_STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Ignore if filesystem is read-only
  }
}
