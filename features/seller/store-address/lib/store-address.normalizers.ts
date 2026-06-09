import { asNullableString, asRecord, unwrapDataPayload } from '@/lib/utils/normalizer.helpers';
import type { StoreAddress } from '../types/store-address.types';

function normalizeStoreAddressRecord(value: unknown): StoreAddress | null {
  const record = asRecord(value);

  if (!record) {
    return null;
  }

  const destination = asRecord(record.destination);

  return {
    id: asNullableString(record.id) ?? '',
    storeName: asNullableString(record.storeName) ?? 'Toko',
    label: asNullableString(record.label) ?? 'Alamat toko',
    originId: asNullableString(record.originId ?? destination?.id),
    originLabel: asNullableString(record.originLabel ?? record.districtName ?? record.district ?? destination?.label),
    districtName: asNullableString(record.districtName ?? record.district ?? destination?.label),
    cityName: asNullableString(record.cityName ?? record.city),
    provinceName: asNullableString(record.provinceName ?? record.province),
    createdAt: asNullableString(record.createdAt),
    updatedAt: asNullableString(record.updatedAt),
  };
}

export function normalizeStoreAddress(value: unknown): StoreAddress | null {
  const payload = unwrapDataPayload(value);

  if (Array.isArray(payload)) {
    return normalizeStoreAddressRecord(payload[0]);
  }

  return normalizeStoreAddressRecord(payload);
}
