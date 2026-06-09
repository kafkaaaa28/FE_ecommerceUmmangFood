import type { Product, ProductStatus } from '../types/products.types';

export const ALL_CATEGORIES_FILTER = 'all';
export const UNCATEGORIZED_FILTER = 'uncategorized';
export const ALL_STATUSES_FILTER = 'all';

export type ProductStatusFilter = typeof ALL_STATUSES_FILTER | ProductStatus;

export type ProductListFilters = {
  categoryId: string;
  searchTerm: string;
  status: ProductStatusFilter;
};

export const DEFAULT_PRODUCT_LIST_FILTERS: ProductListFilters = {
  categoryId: ALL_CATEGORIES_FILTER,
  searchTerm: '',
  status: ALL_STATUSES_FILTER,
};

function matchesCategoryFilter(product: Product, categoryId: string) {
  if (categoryId === ALL_CATEGORIES_FILTER) {
    return true;
  }

  if (categoryId === UNCATEGORIZED_FILTER) {
    return !product.categoryId;
  }

  return product.categoryId === categoryId;
}

function matchesSearchTerm(product: Product, searchTerm: string) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  if (!normalizedSearch) {
    return true;
  }

  const hasMatchingVariant = product.variants.some((variant) => variant.sku.toLowerCase().includes(normalizedSearch) || variant.variantName.toLowerCase().includes(normalizedSearch));

  return product.name.toLowerCase().includes(normalizedSearch) || product.slug.toLowerCase().includes(normalizedSearch) || Boolean(product.category?.name.toLowerCase().includes(normalizedSearch)) || hasMatchingVariant;
}

export function filterProducts(products: Product[], filters: ProductListFilters) {
  return products.filter((product) => {
    const matchesCategory = matchesCategoryFilter(product, filters.categoryId);
    const matchesStatus = filters.status === ALL_STATUSES_FILTER || product.status === filters.status;
    const matchesSearch = matchesSearchTerm(product, filters.searchTerm);

    return matchesCategory && matchesStatus && matchesSearch;
  });
}
