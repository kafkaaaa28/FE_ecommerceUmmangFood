'use client';

import { useMemo, useState } from 'react';
import type { Product } from '@/features/seller/products/types/products.types';
import { filterProductsForSection, getProductsSectionCategories, getProductsSectionStats, paginateProducts } from '@/components/section/products/products-section.helpers';
import type { ProductSortOption } from '@/components/section/products/products-section.types';

type UseProductsSectionControllerParams = {
  initialProducts: Product[];
};

export const useProductsSectionController = ({ initialProducts }: UseProductsSectionControllerParams) => {
  const [sortBy, setSortBy] = useState<ProductSortOption>('newest');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => getProductsSectionCategories(initialProducts), [initialProducts]);
  const stats = useMemo(() => getProductsSectionStats(initialProducts), [initialProducts]);
  const filteredProducts = useMemo(() => filterProductsForSection(initialProducts, selectedCategory, sortBy), [initialProducts, selectedCategory, sortBy]);
  const { activePage, items: paginatedProducts, totalPages } = useMemo(() => paginateProducts(filteredProducts, currentPage), [currentPage, filteredProducts]);

  return {
    categories,
    stats,
    sortBy,
    selectedCategory,
    activePage,
    paginatedProducts,
    totalPages,
    setCurrentPage,
    onCategoryChange: (value: string) => {
      setSelectedCategory(value);
      setCurrentPage(1);
    },
    onSortChange: (value: string) => {
      setSortBy(value as ProductSortOption);
      setCurrentPage(1);
    },
  };
};
