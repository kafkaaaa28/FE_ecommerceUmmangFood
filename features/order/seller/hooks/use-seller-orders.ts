import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ApiGetSellerOrder, ApiGetSellerOrders, ApiUpdateOrderStatus } from '../api/api.client';

export const sellerOrderKeys = {
  all: ['seller-orders'] as const,
  list: (params?: Record<string, unknown>) => ['seller-orders', 'list', params] as const,
  detail: (id: string) => ['seller-orders', 'detail', id] as const,
};

export function useGetSellerOrders(params?: { status?: string; page?: number; search?: string }) {
  return useQuery({
    queryKey: sellerOrderKeys.list(params),
    queryFn: () => ApiGetSellerOrders(params),
  });
}

export function useGetSellerOrder(orderId: string | undefined) {
  return useQuery({
    queryKey: sellerOrderKeys.detail(orderId ?? ''),
    queryFn: () => ApiGetSellerOrder(orderId!),
    enabled: Boolean(orderId),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: string }) =>
      ApiUpdateOrderStatus(orderId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sellerOrderKeys.all });
      toast.success('Status pesanan berhasil diperbarui');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Gagal memperbarui status');
    },
  });
}
