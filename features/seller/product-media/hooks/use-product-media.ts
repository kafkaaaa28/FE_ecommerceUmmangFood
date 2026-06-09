'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMutationErrorMessage } from '@/lib/api/error/common';
import { productKeys } from '../../products/hooks/use-products';
import { ApiDeleteProductMedia, ApiUpdateProductMedia, ApiUploadProductMedia } from '../api/api.client';
import type { ProductMediaUpdatePayload, ProductMediaUploadPayload } from '../types/product-media.types';

export const productMediaKeys = {
  all: ['product-media'] as const,
};

export const useUploadProductMedia = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data: ProductMediaUploadPayload }) => ApiUploadProductMedia(productId, data),
    onSuccess: (_, variables) => {
      toast.success('Upload media berhasil!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: productMediaKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal upload media produk'), { position: 'top-right' });
    },
  });
};

export const useUpdateProductMedia = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ mediaId, data }: { mediaId: string; productId: string; data: ProductMediaUpdatePayload }) => ApiUpdateProductMedia(mediaId, data),
    onSuccess: (_, variables) => {
      toast.success('Media berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: productMediaKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui media produk'), { position: 'top-right' });
    },
  });
};

export const useDeleteProductMedia = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ mediaId }: { mediaId: string; productId: string }) => ApiDeleteProductMedia(mediaId),
    onSuccess: (_, variables) => {
      toast.success('Media berhasil dihapus!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: productMediaKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghapus media produk'), { position: 'top-right' });
    },
  });
};
