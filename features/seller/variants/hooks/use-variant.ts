import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { ProductVariantPayload, ProductVariantUpdatePayload } from '../types/variants.types';
import { ApiCreateVariant, ApiDeleteVariant, ApiUpdateVariant } from '../api/api.client';
import { getMutationErrorMessage } from '@/lib/api/error/common';
import { productKeys } from '../../products/hooks/use-products';

const variantKeys = {
  all: ['variants'] as const,
};
export const useCreateVariant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data: ProductVariantPayload }) => ApiCreateVariant(productId, data),
    onSuccess: (_, variables) => {
      toast.success('Varian berhasil ditambahkan!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: variantKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menambahkan varian'), { position: 'top-right' });
    },
  });
};

export const useUpdateVariant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ variantId, data }: { productId: string; variantId: string; data: ProductVariantUpdatePayload }) => ApiUpdateVariant(variantId, data),
    onSuccess: (_, variables) => {
      toast.success('Varian berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: variantKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui varian'), { position: 'top-right' });
    },
  });
};

export const useDeleteVariant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ variantId }: { productId: string; variantId: string }) => ApiDeleteVariant(variantId),
    onSuccess: (_, variables) => {
      toast.success('Varian berhasil dihapus!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: variantKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghapus varian'), { position: 'top-right' });
    },
  });
};
