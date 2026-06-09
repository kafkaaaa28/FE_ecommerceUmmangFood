'use client';

import { useState } from 'react';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { useSearchCatalog } from './use-seller';

type UseSearchCatalogControllerParams = {
  setIsSearchOpen: (isOpen: boolean) => void;
};

export const useSearchCatalogController = ({ setIsSearchOpen }: UseSearchCatalogControllerParams) => {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 500);
  const { data, isLoading, isError } = useSearchCatalog(debouncedQuery);

  const products = data?.data.products ?? [];
  const categories = data?.data.categories ?? [];
  const isDebouncing = trimmedQuery.length > 0 && trimmedQuery !== debouncedQuery;
  const shouldShowResults = trimmedQuery.length > 0;
  const isPending = isDebouncing || isLoading;
  return {
    query,
    products,
    categories,
    isError,
    isPending,
    shouldShowResults,
    onQueryChange: setQuery,
    closeResults: () => {
      setQuery('');
      setIsSearchOpen(false);
    },
  };
};
