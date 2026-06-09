import { describe, it, expect } from 'vitest';
import {
  buildCheckoutProductMap,
  getCheckoutVariantAvailableStock,
  resolveCheckoutItem,
  formatCheckoutAddress,
  resolveSelectedAddressId,
  buildCheckoutSummary,
} from './checkout.helpers';
import type { Product } from '@/features/seller/products/types/products.types';
import type { AddressListItem } from '@/features/account/address/types/Address.type';

function makeProduct(overrides?: Partial<Product>): Product {
  return {
    id: 'prod-1',
    name: 'Test Product',
    slug: 'test-product',
    description: null,
    status: 'ACTIVE',
    categoryId: null,
    category: null,
    productMedias: [],
    variants: [
      {
        id: 'var-1',
        productId: 'prod-1',
        variantName: '250gr',
        price: 25000,
        weightGram: 250,
        imageUrl: null,
        sku: null,
        isActive: true,
        sortIndex: 0,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        inventory: { id: 'inv-1', variantId: 'var-1', onHand: 20, reserved: 5, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
      },
      {
        id: 'var-2',
        productId: 'prod-1',
        variantName: '500gr',
        price: 45000,
        weightGram: 500,
        imageUrl: 'img.jpg',
        sku: null,
        isActive: true,
        sortIndex: 1,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        inventory: { id: 'inv-2', variantId: 'var-2', onHand: 10, reserved: 10, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
      },
    ],
    imageUrl: null,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    ...overrides,
  };
}

describe('buildCheckoutProductMap', () => {
  it('builds map from products', () => {
    const p1 = makeProduct({ id: 'a' });
    const p2 = makeProduct({ id: 'b' });
    const map = buildCheckoutProductMap([p1, undefined, p2]);
    expect(map.size).toBe(2);
    expect(map.get('a')).toBe(p1);
    expect(map.get('b')).toBe(p2);
  });

  it('filters out undefined products', () => {
    const map = buildCheckoutProductMap([undefined, undefined]);
    expect(map.size).toBe(0);
  });
});

describe('getCheckoutVariantAvailableStock', () => {
  it('returns available stock (onHand - reserved)', () => {
    const product = makeProduct();
    expect(getCheckoutVariantAvailableStock(product, 'var-1')).toBe(15);
  });

  it('returns 0 if fully reserved', () => {
    const product = makeProduct();
    expect(getCheckoutVariantAvailableStock(product, 'var-2')).toBe(0);
  });

  it('returns fallback if variant not found', () => {
    const product = makeProduct();
    expect(getCheckoutVariantAvailableStock(product, 'missing', 5)).toBe(5);
  });

  it('returns 0 if product undefined', () => {
    expect(getCheckoutVariantAvailableStock(undefined, 'var-1', 3)).toBe(3);
  });
});

describe('resolveCheckoutItem', () => {
  it('resolves item with matched product variant', () => {
    const product = makeProduct();
    const stored = { productId: 'prod-1', variantId: 'var-1', quantity: 2 };
    const resolved = resolveCheckoutItem(stored, product);
    expect(resolved.productName).toBe('Test Product');
    expect(resolved.variantName).toBe('250gr');
    expect(resolved.price).toBe(25000);
    expect(resolved.availableStock).toBe(15);
    expect(resolved.isVariantMissing).toBe(false);
    expect(resolved.exceedsStock).toBe(false);
  });

  it('marks variant missing when variant not found', () => {
    const product = makeProduct();
    const stored = { productId: 'prod-1', variantId: 'missing', quantity: 1 };
    const resolved = resolveCheckoutItem(stored, product);
    expect(resolved.isVariantMissing).toBe(true);
    expect(resolved.variantName).toBe('Varian');
  });

  it('marks exceedsStock when qty > available', () => {
    const product = makeProduct();
    const stored = { productId: 'prod-1', variantId: 'var-2', quantity: 5 };
    const resolved = resolveCheckoutItem(stored, product);
    expect(resolved.exceedsStock).toBe(true);
    expect(resolved.availableStock).toBe(0);
  });
});

describe('formatCheckoutAddress', () => {
  it('joins non-empty fields with comma', () => {
    const addr: AddressListItem = {
      id: 'addr-1',
      label: 'Rumah',
      recipientName: 'John',
      phone: '0812',
      jalan: 'Jl. Merdeka',
      detail: 'Blok A',
      kelurahan: 'Kebon Jeruk',
      kecamatan: 'Palmerah',
      kota: 'Jakarta Barat',
      provinsi: 'DKI Jakarta',
      origin: 'jakbar',
      kodePos: '12345',
    };
    expect(formatCheckoutAddress(addr)).toBe('Jl. Merdeka, Blok A, Kebon Jeruk, Palmerah, Jakarta Barat, DKI Jakarta');
  });

  it('handles empty detail', () => {
    const addr: AddressListItem = {
      id: 'addr-2',
      label: 'Kantor',
      recipientName: 'Jane',
      phone: '0813',
      jalan: 'Jl. Sudirman',
      detail: null,
      kelurahan: 'Menteng',
      kecamatan: 'Menteng',
      kota: 'Jakarta Pusat',
      provinsi: 'DKI Jakarta',
      origin: 'jakpus',
      kodePos: null,
    };
    expect(formatCheckoutAddress(addr)).toBe('Jl. Sudirman, Menteng, Menteng, Jakarta Pusat, DKI Jakarta');
  });
});

describe('resolveSelectedAddressId', () => {
  const addresses: AddressListItem[] = [
    {
      id: 'a1', label: 'Rumah', recipientName: 'A', phone: '1',
      jalan: 'Jl A', detail: null, kelurahan: 'X', kecamatan: 'Y',
      kota: 'Z', provinsi: 'P', origin: null, kodePos: null,
    },
    {
      id: 'a2', label: 'Kantor', recipientName: 'B', phone: '2',
      jalan: 'Jl B', detail: null, kelurahan: 'X', kecamatan: 'Y',
      kota: 'Z', provinsi: 'P', origin: null, kodePos: null,
    },
  ];

  it('returns selected address if it exists', () => {
    expect(resolveSelectedAddressId(addresses, 'a2')).toBe('a2');
  });

  it('falls back to first address if selected not found', () => {
    expect(resolveSelectedAddressId(addresses, 'missing')).toBe('a1');
  });

  it('returns empty string for empty list', () => {
    expect(resolveSelectedAddressId([], 'missing')).toBe('');
  });
});

describe('buildCheckoutSummary', () => {
  it('calculates totals correctly', () => {
    const items = [
      { productId: 'p1', variantId: 'v1', productName: 'A', productSlug: 'a', variantName: 'V1', quantity: 2, price: 10000, imageUrl: null, weightGram: 100, availableStock: 10, isVariantMissing: false, exceedsStock: false },
      { productId: 'p2', variantId: 'v2', productName: 'B', productSlug: 'b', variantName: 'V2', quantity: 3, price: 20000, imageUrl: null, weightGram: 200, availableStock: 10, isVariantMissing: false, exceedsStock: false },
    ];
    const summary = buildCheckoutSummary(items);
    expect(summary.totalItems).toBe(5);
    expect(summary.subtotal).toBe(80000);
    expect(summary.totalWeightGram).toBe(800);
    expect(summary.hasUnavailableItem).toBe(false);
  });

  it('flags unavailable items', () => {
    const items = [
      { productId: 'p1', variantId: 'v1', productName: 'A', productSlug: 'a', variantName: 'V1', quantity: 1, price: 5000, imageUrl: null, weightGram: 100, availableStock: 0, isVariantMissing: true, exceedsStock: false },
    ];
    expect(buildCheckoutSummary(items).hasUnavailableItem).toBe(true);
  });
});
