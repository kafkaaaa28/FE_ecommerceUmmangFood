import { getProductCategoryName, getProductPriceRange, getProductVariantCount, isProductLowStock } from '@/features/seller/products/lib/products.helpers';
import type { Product } from '@/features/seller/products/types/products.types';
import type { ProductSortOption } from './products-section.types';

export const PRODUCTS_PER_PAGE = 12;

export function getProductsSectionCategories(products: Product[]) {
  return Array.from(new Set(products.map((product) => getProductCategoryName(product)))).sort((left, right) => left.localeCompare(right, 'id-ID'));
}

export function sortProductsForSection(products: Product[], sortBy: ProductSortOption) {
  return [...products].sort((left, right) => compareProducts(left, right, sortBy));
}

export function filterProductsForSection(products: Product[], selectedCategory: string, sortBy: ProductSortOption) {
  const filteredProducts = selectedCategory === 'all' ? products : products.filter((product) => getProductCategoryName(product) === selectedCategory);

  return sortProductsForSection(filteredProducts, sortBy);
}

export function getProductsSectionStats(products: Product[]) {
  return {
    total: products.length,
    categories: getProductsSectionCategories(products).length,
    variants: products.reduce((total, product) => total + getProductVariantCount(product), 0),
    lowStock: products.filter((product) => isProductLowStock(product)).length,
  };
}

export function paginateProducts(products: Product[], currentPage: number, itemsPerPage = PRODUCTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage));
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * itemsPerPage;

  return {
    totalPages,
    activePage,
    items: products.slice(startIndex, startIndex + itemsPerPage),
  };
}

export function getVisiblePages(currentPage: number, totalPages: number) {
  const visiblePages: number[] = [];
  const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
  const endPage = Math.min(totalPages, startPage + 4);

  for (let pageNumber = startPage; pageNumber <= endPage; pageNumber += 1) {
    visiblePages.push(pageNumber);
  }

  return visiblePages;
}

function compareProducts(left: Product, right: Product, sortBy: ProductSortOption) {
  switch (sortBy) {
    case 'price-asc':
      return getMinimumPrice(left) - getMinimumPrice(right);
    case 'price-desc':
      return getMaximumPrice(right) - getMaximumPrice(left);
    case 'popular':
      return getProductVariantCount(right) - getProductVariantCount(left);
    case 'newest':
    default:
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
  }
}

function getMinimumPrice(product: Product) {
  return getProductPriceRange(product).min ?? 0;
}

function getMaximumPrice(product: Product) {
  return getProductPriceRange(product).max ?? 0;
}
