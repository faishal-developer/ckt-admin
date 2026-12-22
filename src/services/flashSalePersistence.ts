import { FlashSaleRecord } from '../components/flash-sale/types';

export function syncFlashSalesFromDisk(store: FlashSaleRecord[]): FlashSaleRecord[] {
  return store;
}

export function persistFlashSalesToDisk(_store: FlashSaleRecord[]): void {
  void _store;
}
