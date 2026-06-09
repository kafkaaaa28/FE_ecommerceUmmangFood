import { apiFetchClientData } from '@/lib/api/express.client';
import { normalizeStockMovement, normalizeStockMovementCollection } from '../lib/stock-movement.normalizers';
import type { StockMovementInput, StockMovementListQuery, StockMovementResponse, StockMovementUpdateInput } from '../types/stock-movements.types';

function buildStockMovementQueryString(query?: StockMovementListQuery) {
  const params = new URLSearchParams();

  if (query?.inventoryId) {
    params.set('inventoryId', query.inventoryId);
  }

  if (query?.type) {
    params.set('type', query.type);
  }

  const queryString = params.toString();

  return queryString ? `?${queryString}` : '';
}

export async function ApiGetStockMovements(query?: StockMovementListQuery): Promise<StockMovementResponse[]> {
  const payload = await apiFetchClientData<unknown>(`/api/products/stock-movements${buildStockMovementQueryString(query)}`, {
    method: 'GET',
  });

  return normalizeStockMovementCollection(payload);
}

export async function ApiGetStockMovementById(movementId: string): Promise<StockMovementResponse> {
  const payload = await apiFetchClientData<unknown>(`/api/products/stock-movements/${movementId}`, {
    method: 'GET',
  });

  return normalizeStockMovement(payload);
}

export async function ApiCreateStockMovement(data: StockMovementInput): Promise<StockMovementResponse> {
  const payload = await apiFetchClientData<unknown>('/api/products/stock-movements', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  return normalizeStockMovement(payload);
}

export async function ApiUpdateStockMovement(movementId: string, data: StockMovementUpdateInput): Promise<StockMovementResponse> {
  const payload = await apiFetchClientData<unknown>(`/api/products/stock-movements/${movementId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  return normalizeStockMovement(payload);
}

export async function ApiDeleteStockMovement(movementId: string): Promise<void> {
  await apiFetchClientData<unknown>(`/api/products/stock-movements/${movementId}`, {
    method: 'DELETE',
  });
}
