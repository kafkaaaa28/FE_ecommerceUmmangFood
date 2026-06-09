import { searchCatalog } from '../api/api.client';
import { useQuery } from '@tanstack/react-query';

export const useSearchCatalog = (query: string) => {
  const normalizedQuery = query.trim();

  return useQuery({
    queryKey: ['catalog', normalizedQuery],
    queryFn: () => searchCatalog(normalizedQuery),
    enabled: Boolean(normalizedQuery),
  });
};
