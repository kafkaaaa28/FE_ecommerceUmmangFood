import { asNumber, asRecord, asString, unwrapDataPayload } from '../../../../lib/utils/normalizer.helpers';
import type { StockMovementActorSummary, StockMovementResponse, StockMovementType } from '../types/stock-movements.types';

const STOCK_MOVEMENT_TYPES: StockMovementType[] = ['STOCK_IN', 'STOCK_OUT', 'ADJUSTMENT', 'RESERVE', 'RELEASE', 'DEDUCT'];

function normalizeStockMovementType(value: unknown): StockMovementType {
  return STOCK_MOVEMENT_TYPES.includes(value as StockMovementType) ? (value as StockMovementType) : 'ADJUSTMENT';
}

function normalizeActorSummary(value: unknown): StockMovementActorSummary | null {
  const record = asRecord(value);

  if (!record) {
    return null;
  }

  return {
    id: asString(record.id),
    name: asString(record.name) || null,
    email: asString(record.email),
    image: asString(record.image) || null,
  };
}

function normalizeStockMovementItem(value: unknown): StockMovementResponse | null {
  const record = asRecord(unwrapDataPayload(value));

  if (!record) {
    return null;
  }

  const actorRecord = asRecord(record.actor) ?? asRecord(record.user);
  const actor =
    normalizeActorSummary(actorRecord) ??
    (asString(record.actorName ?? record.actorEmail)
      ? {
          id: asString(record.actorId),
          name: asString(record.actorName) || null,
          email: asString(record.actorEmail),
          image: asString(record.actorImage) || null,
        }
      : null);

  return {
    id: asString(record.id),
    inventoryId: asString(record.inventoryId),
    type: normalizeStockMovementType(record.type),
    qty: asNumber(record.qty) ?? 0,
    note: asString(record.note) || null,
    refType: asString(record.refType) || null,
    refId: asString(record.refId) || null,
    actorId: asString(record.actorId) || actor?.id || null,
    actor,
    createdAt: asString(record.createdAt),
  };
}

export function normalizeStockMovement(value: unknown): StockMovementResponse {
  return (
    normalizeStockMovementItem(value) ?? {
      id: '',
      inventoryId: '',
      type: 'ADJUSTMENT',
      qty: 0,
      note: null,
      refType: null,
      refId: null,
      actorId: null,
      actor: null,
      createdAt: '',
    }
  );
}

export function normalizeStockMovementCollection(value: unknown): StockMovementResponse[] {
  const payload = unwrapDataPayload(value);

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map(normalizeStockMovementItem).filter((item): item is StockMovementResponse => item !== null);
}
