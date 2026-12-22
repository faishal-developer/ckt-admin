import type { ServerComboRecord } from "./comboAdminService";

export function syncCombosFromDisk(store: ServerComboRecord[]): ServerComboRecord[] {
  return store;
}

export function persistCombosToDisk(_store: ServerComboRecord[]): void {
  void _store;
}
