import { formatCurrencyID } from '@/lib/utils/format';
import { createSlug } from '@/lib/utils/text';
import { getVariantAvailableStock } from '../../variants/lib/variant.helpers';
import type { Product, ProductBadgeVariant, ProductFormValues, ProductPayload, ProductStatus } from '../types/products.types';

export function buildProductPayload(values: ProductFormValues): ProductPayload {
  const slug = createSlug(values.name) || 'produk-baru';

  return {
    name: values.name.trim(),
    slug,
    description: values.description.trim() || null,
    status: values.status,
    categoryId: values.categoryId || null,
  };
}

export function toProductFormValues(product: Product): ProductFormValues {
  return {
    name: product.name,
    description: product.description ?? '',
    status: product.status,
    categoryId: product.categoryId ?? '',
  };
}

export function getProductStatusMeta(status: ProductStatus): { label: string; variant: ProductBadgeVariant } {
  if (status === 'ACTIVE') {
    return {
      label: 'Aktif',
      variant: 'success',
    };
  }

  if (status === 'INACTIVE') {
    return {
      label: 'Nonaktif',
      variant: 'secondary',
    };
  }

  return {
    label: 'Draft',
    variant: 'outline',
  };
}

export function getProductVariantCount(product: Product) {
  return product.variants.length;
}

export function getProductCategoryName(product: Product) {
  return product.category?.name ?? 'Tanpa kategori';
}

export function getProductMediaCount(product: Product) {
  const variantMediaCount = product.variants.reduce((sum, variant) => sum + variant.productMedias.length, 0);

  return product.productMedias.length + variantMediaCount;
}

export function getProductTotalStock(product: Product) {
  return product.variants.reduce((sum, variant) => sum + getVariantAvailableStock(variant), 0);
}

export function getProductPrimaryImage(product: Product) {
  if (product.imageUrl) {
    return product.imageUrl;
  }

  if (product.productMedias[0]?.url) {
    return product.productMedias[0].url;
  }

  return product.variants.find((variant) => variant.imageUrl)?.imageUrl ?? null;
}

export function getProductPriceRange(product: Product): { min: number | null; max: number | null } {
  const prices = product.variants.map((variant) => variant.price).filter((price): price is number => price !== null);

  if (prices.length === 0) {
    return {
      min: null,
      max: null,
    };
  }

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function formatProductPriceRange(product: Product) {
  const priceRange = getProductPriceRange(product);

  if (priceRange.min === null || priceRange.max === null) {
    return '-';
  }

  if (priceRange.min === priceRange.max) {
    return formatCurrencyID(priceRange.min);
  }

  return `${formatCurrencyID(priceRange.min)} - ${formatCurrencyID(priceRange.max)}`;
}

export function getProductPrimarySku(product: Product) {
  const activeVariant = product.variants.find((variant) => variant.isActive && variant.sku);

  if (activeVariant?.sku) {
    return activeVariant.sku;
  }

  return product.variants.find((variant) => variant.sku)?.sku ?? null;
}

export function isProductNew(product: Product, days = 7) {
  if (!product.createdAt) {
    return false;
  }

  const thresholdDate = new Date();
  thresholdDate.setDate(thresholdDate.getDate() - days);

  return new Date(product.createdAt) > thresholdDate;
}

export function isProductLowStock(product: Product, threshold = 10) {
  const totalAvailableStock = getProductTotalStock(product);

  return totalAvailableStock > 0 && totalAvailableStock <= threshold;
}

export function getProductInventoryState(product: Product): { label: string; variant: ProductBadgeVariant } {
  if (product.status === 'DRAFT') {
    return {
      label: 'Draft',
      variant: 'secondary',
    };
  }

  if (product.status === 'INACTIVE') {
    return {
      label: 'Nonaktif',
      variant: 'secondary',
    };
  }

  if (product.variants.length === 0) {
    return {
      label: 'Belum ada varian',
      variant: 'outline',
    };
  }

  const totalAvailableStock = getProductTotalStock(product);
  if (totalAvailableStock <= 0) {
    return {
      label: 'Stok habis',
      variant: 'danger',
    };
  }

  if (totalAvailableStock <= 10) {
    return {
      label: 'Perlu restock',
      variant: 'warning',
    };
  }

  return {
    label: 'Siap dijual',
    variant: 'success',
  };
}
