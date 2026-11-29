import fs from "node:fs";
import path from "node:path";
import type { ServerComboRecord } from "./comboAdminService";

const COMBOS_STORE_FILE = path.join(process.cwd(), ".data", "combos.json");

export function syncCombosFromDisk(store: ServerComboRecord[]): ServerComboRecord[] {
  try {
    if (!fs.existsSync(COMBOS_STORE_FILE)) return store;
    const raw = fs.readFileSync(COMBOS_STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      store.splice(0, store.length, ...parsed);
    }
  } catch {
    // Safe fallback to in-memory seed
  }
  return store;
}

export function persistCombosToDisk(store: ServerComboRecord[]): void {
  try {
    fs.mkdirSync(path.dirname(COMBOS_STORE_FILE), { recursive: true });
    fs.writeFileSync(COMBOS_STORE_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch {
    // Ignore if filesystem is read-only
  }
}
