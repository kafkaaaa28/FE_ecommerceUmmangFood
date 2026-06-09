import type { StoreAddress } from '../types/store-address.types';

export function formatStoreAddressArea(address: StoreAddress | null | undefined) {
  if (!address) {
    return '-';
  }

  return [address.originLabel, address.cityName, address.provinceName].filter(Boolean).join(', ') || address.originId || '-';
}
