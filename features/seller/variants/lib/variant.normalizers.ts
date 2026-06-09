import { asBoolean, asNumber, asNullableString, asRecord, asString, unwrapDataPayload } from '../../../../lib/utils/normalizer.helpers';
import { normalizeProductMediaCollection } from '../../product-media/lib/product-media.normalizers';
import type { InventorySummary, ProductVariant } from '../types/variants.types';

function normalizeInventory(value: unknown): InventorySummary | null {
  const record = asRecord(value);

  if (!record) {
    return null;
  }

  return {
    id: asString(record.id),
    onHand: asNumber(record.onHand),
    reserved: asNumber(record.reserved),
    reorderLevel: asNumber(record.reorderLevel),
  };
}

function normalizeProductVariantItem(value: unknown): ProductVariant | null {
  const record = asRecord(unwrapDataPayload(value));

  if (!record) {
    return null;
  }

  return {
    id: asString(record.id),
    productId: asString(record.productId),
    sku: asString(record.sku),
    variantName: asString(record.variantName),
    price: asNumber(record.price),
    weightGram: asNumber(record.weightGram),
    isActive: asBoolean(record.isActive, true),
    imageUrl: asNullableString(record.imageUrl),
    productMedias: normalizeProductMediaCollection(record.productMedias),
    inventory: normalizeInventory(record.inventory),
  };
}

export function normalizeProductVariant(value: unknown): ProductVariant {
  return (
    normalizeProductVariantItem(value) ?? {
      id: '',
      productId: '',
      sku: '',
      variantName: '',
      price: null,
      weightGram: null,
      isActive: true,
      imageUrl: null,
      productMedias: [],
      inventory: null,
    }
  );
}

export function normalizeProductVariantCollection(value: unknown): ProductVariant[] {
  const payload = unwrapDataPayload(value);

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map(normalizeProductVariantItem).filter((item): item is ProductVariant => item !== null);
}
