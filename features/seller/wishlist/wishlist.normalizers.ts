import { asNullableString, asNumber, asRecord, asString, unwrapDataPayload } from '../../../lib/utils/normalizer.helpers';
import type { WishlistItem, WishlistProduct } from './wishlist.types';

function normalizeWishlistProduct(value: unknown): WishlistProduct {
  const record = asRecord(value);
  const variantRecord = asRecord(record?.variant);
  const productMedias = Array.isArray(record?.productMedias) ? record.productMedias : Array.isArray(record?.ProductMedias) ? record.ProductMedias : [];
  const firstMedia = asRecord(productMedias[0]);

  return {
    id: asString(record?.id),
    name: asString(record?.name) || 'Produk',
    slug: asString(record?.slug) || 'produk',
    imageUrl: asNullableString(record?.imageUrl ?? firstMedia?.url ?? firstMedia?.mediaUrl),
    price: asNumber(record?.price ?? variantRecord?.price),
  };
}

export function normalizeWishlistItem(value: unknown): WishlistItem {
  const record = asRecord(unwrapDataPayload(value));
  const product = normalizeWishlistProduct(record?.product);
  const createdAtValue = record?.createdAt;

  return {
    id: asString(record?.id ?? record?.wishlistId ?? product.id),
    productId: asString(record?.productId ?? product.id),
    createdAt: createdAtValue ? new Date(asString(createdAtValue)) : null,
    product,
  };
}

export function normalizeWishlistCollection(value: unknown): WishlistItem[] {
  const payload = unwrapDataPayload(value);

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map(normalizeWishlistItem);
}
