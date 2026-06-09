import { asNullableString, asNumber, asNumberOrDefault, asRecord, asString, unwrapDataPayload } from '../../../lib/utils/normalizer.helpers';
import type { CartItemProductResponse, CartItemResponse, CartResponse } from './cart.types';

function normalizeMediaCollection(value: unknown) {
  if (Array.isArray(value)) {
    return value;
  }

  const mediaRecord = asRecord(value);

  return mediaRecord ? [mediaRecord] : [];
}

function normalizeCartProduct(value: unknown) {
  const record = asRecord(value);
  const productMedias = normalizeMediaCollection(record?.productMedias ?? record?.ProductMedias);

  const firstMedia = asRecord(productMedias[0]);

  return {
    id: asString(record?.id),
    name: asString(record?.name) || 'Produk',
    slug: asString(record?.slug) || 'produk',
    productMedias: productMedias.map((media) => ({
      id: asString(media?.id),
      url: asString(media?.url) || asString(media?.mediaUrl) || '',
    })),
    imageUrl: asNullableString(record?.imageUrl ?? firstMedia?.url ?? firstMedia?.mediaUrl),
  };
}
function normalizeCartVariant(value: unknown, variantId?: unknown) {
  const record = asRecord(value);
  const productMedias = normalizeMediaCollection(record?.productMedias);

  const firstMedia = asRecord(productMedias[0]);
  const inventory = asRecord(record?.inventory);

  return {
    id: asString(record?.id ?? variantId),
    sku: asNullableString(record?.sku),
    variantName: asNullableString(record?.variantName),
    price: asNumber(record?.price),
    imageUrl: asNullableString(record?.imageUrl ?? firstMedia?.url),
    inventory: inventory
      ? {
          onHand: asNumberOrDefault(inventory.onHand, 0),
          reserved: asNumberOrDefault(inventory.reserved, 0),
        }
      : null,
  };
}
function normalizeCartItem(value: unknown): CartItemResponse {
  const record = asRecord(value);
  const product = normalizeCartProduct(record?.product);
  const variant = normalizeCartVariant(record?.variant, record?.variantId);

  return {
    id: asString(record?.id ?? record?.cartItemId ?? product.id),
    productId: asString(record?.productId ?? product.id),
    variantId: asString(record?.variantId ?? variant.id),
    quantity: asNumberOrDefault(record?.quantity, 1),
    product,
    variant,
  };
}

export function normalizeCart(value: unknown): CartResponse {
  const payload = unwrapDataPayload(value);
  const payloadRecord = asRecord(payload);
  const record = asRecord(payloadRecord?.res) ?? payloadRecord;
  const items = Array.isArray(record?.items) ? record.items.map(normalizeCartItem) : [];

  return {
    id: asNullableString(record?.id),
    userId: asString(record?.userId),
    totalItems: asNumberOrDefault(record?.totalItems, items.length),
    totalQuantity: asNumberOrDefault(
      record?.totalQuantity,
      items.reduce((total, item) => total + item.quantity, 0),
    ),
    items,
  };
}
