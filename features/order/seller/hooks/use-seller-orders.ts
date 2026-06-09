import { useQuery } from '@tanstack/react-query';
import { ApiGetSellerOrders } from '../api/api.client';

export const sellerOrderKeys = {
  all: ['seller-orders'] as const,
  list: (params?: Record<string, unknown>) => ['seller-orders', 'list', params] as const,
};

export function useGetSellerOrders(params?: { status?: string; page?: number }) {
  return useQuery({
    queryKey: sellerOrderKeys.list(params),
    queryFn: () => ApiGetSellerOrders(params),
  });
}
