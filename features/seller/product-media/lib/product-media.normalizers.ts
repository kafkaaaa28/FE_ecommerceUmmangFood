import { asBoolean, asNumberOrDefault, asNullableString, asRecord, asString, unwrapDataPayload } from '../../../../lib/utils/normalizer.helpers';
import type { ProductMedia } from '../types/product-media.types';

function normalizeProductMediaItem(value: unknown): ProductMedia | null {
  const record = asRecord(unwrapDataPayload(value));

  if (!record) {
    return null;
  }

  const url = asString(record.url ?? record.secureUrl ?? record.imageUrl);

  if (!url) {
    return null;
  }

  return {
    id: asString(record.id ?? url),
    productId: asString(record.productId),
    variantId: asNullableString(record.variantId),
    type: asNullableString(record.type),
    url,
    alt: asNullableString(record.alt),
    sortOrder: asNumberOrDefault(record.sortOrder),
    isPrimary: asBoolean(record.isPrimary),
    createdAt: asString(record.createdAt),
  };
}

export function normalizeProductMedia(value: unknown): ProductMedia {
  return (
    normalizeProductMediaItem(value) ?? {
      id: '',
      productId: '',
      variantId: null,
      type: null,
      url: '',
      alt: null,
      sortOrder: 0,
      isPrimary: false,
      createdAt: '',
    }
  );
}

export function normalizeProductMediaCollection(value: unknown): ProductMedia[] {
  const payload = unwrapDataPayload(value);

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map(normalizeProductMediaItem).filter((item): item is ProductMedia => item !== null);
}
