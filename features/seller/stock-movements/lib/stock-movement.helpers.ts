import type { StockMovementSchema } from '../schema/stock-movements.schema';
import type { StockMovementInput, StockMovementResponse, StockMovementType, UserStockMovementType } from '../types/stock-movements.types';

export type InventoryLookupItem = {
  productName: string;
  sku: string | null;
  variantName: string;
};
export const USER_STOCK_MOVEMENT_OPTIONS: Array<{ label: string; value: UserStockMovementType }> = [
  { label: 'Stok Masuk', value: 'STOCK_IN' },
  { label: 'Stok Keluar', value: 'STOCK_OUT' },
  { label: 'Penyesuaian', value: 'ADJUSTMENT' },
];

export const STOCK_MOVEMENT_TYPE_LABELS: Record<StockMovementType, string> = {
  STOCK_IN: 'Barang Masuk',
  STOCK_OUT: 'Barang Keluar',
  ADJUSTMENT: 'Penyesuaian Stok',
  RESERVE: 'Alokasi Stok',
  RELEASE: 'Pembatalan Alokasi',
  DEDUCT: 'Pengurangan Sistem',
};

export function buildStockMovementPayload(values: StockMovementSchema): StockMovementInput {
  return {
    inventoryId: values.inventoryId,
    type: values.type,
    qty: values.qty,
    note: values.note?.trim() || null,
    refType: null,
    refId: null,
  };
}

export function getStockMovementTypeLabel(type: StockMovementType) {
  return STOCK_MOVEMENT_TYPE_LABELS[type];
}

export function getStockMovementQtyLabel(movement: StockMovementResponse) {
  const { type, qty } = movement;

  switch (type) {
    case 'STOCK_IN':
      return `+${Math.abs(qty)}`;

    case 'STOCK_OUT':
      return `-${Math.abs(qty)}`;

    case 'ADJUSTMENT':
      return qty > 0 ? `+${qty}` : `${qty}`;

    case 'RESERVE':
      return `+${Math.abs(qty)}`;

    case 'RELEASE':
      return `-${Math.abs(qty)}`;

    case 'DEDUCT':
      return `-${Math.abs(qty)}`;

    default:
      return `${qty}`;
  }
}

export function getStockMovementActorLabel(movement: StockMovementResponse) {
  return movement.actor?.name || movement.actor?.email || movement.actorId || 'Sistem';
}

export function getMovementDisplayInfo(inventoryLookup?: InventoryLookupItem) {
  return {
    productName: inventoryLookup?.productName,
    sku: inventoryLookup?.sku || '-',
    variantName: inventoryLookup?.variantName,
  };
}

export function matchesStockMovementSearch(movement: StockMovementResponse, searchTerm: string, inventoryLookup?: InventoryLookupItem) {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  if (!normalizedSearch) return true;

  const searchable = [
    movement.inventoryId,
    inventoryLookup?.productName,
    inventoryLookup?.variantName,
    inventoryLookup?.sku,
    movement.actor?.name,
    movement.actor?.email,
    movement.actor?.id,
    movement.actorId,
    movement.note,
    movement.refType,
    movement.refId,
    getStockMovementTypeLabel(movement.type),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return searchable.includes(normalizedSearch);
}
