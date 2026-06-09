import { apiFetchClientData } from '@/lib/api/express.client';
import { normalizeStoreAddress } from '../lib/store-address.normalizers';
import type { CreateStoreAddressSchema } from '../schema/store-address.schema';
import type { StoreAddress } from '../types/store-address.types';

export async function createStoreAddress(data: CreateStoreAddressSchema): Promise<StoreAddress | null> {
  const response = await apiFetchClientData<unknown>('/api/addresses/seller', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  return normalizeStoreAddress(response);
}
export async function getStoreAddress(): Promise<StoreAddress | null> {
  const response = await apiFetchClientData<unknown>('/api/addresses/seller', {
    method: 'GET',
  });

  return normalizeStoreAddress(response);
}
