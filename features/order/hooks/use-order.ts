import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ApiCreateOrder, ApiCreateSnapToken, ApiGetMyOrders, ApiGetOrder } from '../api/api.client';
import type { CreateOrderInput } from '../types/order.types';

export const orderKeys = {
  all: ['orders'] as const,
  list: (params?: Record<string, unknown>) => ['orders', 'list', params] as const,
  detail: (id: string) => ['orders', 'detail', id] as const,
};

export function useGetOrder(orderId: string | undefined) {
  return useQuery({
    queryKey: orderKeys.detail(orderId ?? ''),
    queryFn: () => ApiGetOrder(orderId!),
    enabled: Boolean(orderId),
  });
}

export function useGetMyOrders(params?: { status?: string; page?: number }) {
  return useQuery({
    queryKey: orderKeys.list(params),
    queryFn: () => ApiGetMyOrders(params),
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOrderInput) => ApiCreateOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Gagal membuat pesanan');
    },
  });
}

export function useCreateSnapToken() {
  return useMutation({
    mutationFn: (orderId: string) => ApiCreateSnapToken(orderId),
    onError: (error: Error) => {
      toast.error(error.message || 'Gagal membuat pembayaran');
    },
  });
}
