import type { AddressListItem } from '@/features/account/address/types/Address.type';
import type { Product } from '@/features/seller/products/types/products.types';
import type { ResolvedCheckoutItem, StoredCheckoutItem } from '../types/checkout.types';

export const CHECKOUT_STORAGE_KEY = 'checkout-items';

export function clearStoredCheckoutItems() {
  if (typeof window !== 'undefined') {
    window.sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
  }
}

export function readStoredCheckoutItems() {
  if (typeof window === 'undefined') {
    return [];
  }

  const rawValue = window.sessionStorage.getItem(CHECKOUT_STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is StoredCheckoutItem => Boolean(item?.productId) && Boolean(item?.variantId) && typeof item?.quantity === 'number' && item.quantity > 0);
  } catch {
    return [];
  }
}

export function buildCheckoutProductMap(products: Array<Product | undefined>) {
  return new Map(products.filter((product): product is Product => Boolean(product)).map((product) => [product.id, product]));
}

export function getCheckoutVariantAvailableStock(product: Product | undefined, variantId: string, fallback?: number) {
  const variant = product?.variants.find((item) => item.id === variantId);

  if (!variant) {
    return Math.max(fallback ?? 0, 0);
  }

  const onHand = variant.inventory?.onHand ?? 0;
  const reserved = variant.inventory?.reserved ?? 0;

  return Math.max(onHand - reserved, 0);
}

export function resolveCheckoutItem(item: StoredCheckoutItem, product: Product | undefined): ResolvedCheckoutItem {
  const variant = product?.variants.find((currentVariant) => currentVariant.id === item.variantId);
  const availableStock = getCheckoutVariantAvailableStock(product, item.variantId, item.availableStock);

  return {
    productId: item.productId,
    variantId: item.variantId,
    productName: product?.name ?? item.productName ?? 'Produk',
    productSlug: product?.slug ?? null,
    variantName: variant?.variantName ?? item.variantName ?? 'Varian',
    quantity: item.quantity,
    price: variant?.price ?? item.price ?? null,
    imageUrl: variant?.imageUrl ?? product?.imageUrl ?? item.imageUrl ?? null,
    weightGram: variant?.weightGram ?? item.weightGram ?? null,
    availableStock,
    isVariantMissing: Boolean(product) && !variant,
    exceedsStock: item.quantity > availableStock,
  };
}

export function formatCheckoutAddress(address: AddressListItem) {
  return [address.jalan, address.detail, address.kelurahan, address.kecamatan, address.kota, address.provinsi].filter(Boolean).join(', ');
}

export function resolveSelectedAddressId(addresses: AddressListItem[], selectedAddressId: string) {
  if (addresses.some((address) => address.id === selectedAddressId)) {
    return selectedAddressId;
  }

  return addresses[0]?.id ?? '';
}

export function buildCheckoutSummary(items: ResolvedCheckoutItem[]) {
  return {
    totalItems: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + (item.price ?? 0) * item.quantity, 0),
    totalWeightGram: items.reduce((total, item) => total + (item.weightGram ?? 0) * item.quantity, 0),
    hasUnavailableItem: items.some((item) => item.isVariantMissing || item.exceedsStock),
  };
}
