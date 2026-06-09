'use client';

import { useGetCategories } from '../hooks/use-categories';

export const useCategoriesStatsController = () => {
  const { data, isLoading } = useGetCategories();
  const categories = data?.data ?? [];

  return {
    isLoading,
    totalCategories: categories.length,
    activeCategories: categories.length,
    totalProducts: categories.length,
    latestCategoryName: categories[0]?.name ?? '-',
  };
};
