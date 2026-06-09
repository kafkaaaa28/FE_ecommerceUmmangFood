'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMutationErrorMessage } from '@/lib/api/error/common';
import { productKeys } from '../../products/hooks/use-products';
import { ApiCreateStockMovement, ApiDeleteStockMovement, ApiGetStockMovements, ApiUpdateStockMovement } from '../api/api.client';
import type { StockMovementInput, StockMovementListQuery, StockMovementUpdateInput } from '../types/stock-movements.types';

export const stockMovementKeys = {
  all: ['stock-movements'] as const,
  list: (query?: StockMovementListQuery) => ['stock-movements', 'list', query?.inventoryId ?? null, query?.type ?? null] as const,
};

export const useGetStockMovements = (query?: StockMovementListQuery) =>
  useQuery({
    queryKey: stockMovementKeys.list(query),
    queryFn: () => ApiGetStockMovements(query),
    refetchOnWindowFocus: false,
  });

export const useCreateStockMovement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data }: { data: StockMovementInput; productId?: string }) => ApiCreateStockMovement(data),
    onSuccess: (_, variables) => {
      toast.success('Stok berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });

      if (variables.productId) {
        queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
      }
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui stok'), { position: 'top-right' });
    },
  });
};

export const useUpdateStockMovement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ movementId, data }: { movementId: string; data: StockMovementUpdateInput }) => ApiUpdateStockMovement(movementId, data),
    onSuccess: () => {
      toast.success('Riwayat stok berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui riwayat stok'), { position: 'top-right' });
    },
  });
};

export const useDeleteStockMovement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (movementId: string) => ApiDeleteStockMovement(movementId),
    onSuccess: () => {
      toast.success('Riwayat stok berhasil dihapus!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghapus riwayat stok'), { position: 'top-right' });
    },
  });
};
