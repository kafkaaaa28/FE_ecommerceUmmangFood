'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMutationErrorMessage } from '@/lib/api/error/common';
import { ApiCreateProduct, ApiDeleteProduct, ApiGetProductById, ApiGetProducts, ApiUpdateProduct } from '../api/api.client';
import type { Product, ProductListQuery, ProductPayload } from '../types/products.types';

export const productKeys = {
  all: ['products'] as const,
  list: (query?: ProductListQuery) => ['products', 'list', query?.categoryId ?? null, query?.status ?? null] as const,
  detail: (productId: string) => ['products', productId] as const,
};

export const useGetProducts = (query?: ProductListQuery) =>
  useQuery<Product[]>({
    queryKey: productKeys.list(query),
    queryFn: () => ApiGetProducts(query),
    refetchOnWindowFocus: false,
  });

export const useGetProductById = (productId: string) =>
  useQuery<Product>({
    queryKey: productKeys.detail(productId),
    queryFn: () => ApiGetProductById(productId),
    enabled: Boolean(productId),
    refetchOnWindowFocus: false,
  });

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProductPayload) => ApiCreateProduct(data),
    onSuccess: () => {
      toast.success('Produk berhasil ditambahkan!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menambahkan produk'), { position: 'top-right' });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data: ProductPayload }) => ApiUpdateProduct(productId, data),
    onSuccess: (_, variables) => {
      toast.success('Produk berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.productId) });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui produk'), { position: 'top-right' });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => ApiDeleteProduct(productId),
    onSuccess: () => {
      toast.success('Produk berhasil dihapus!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghapus produk'), { position: 'top-right' });
    },
  });
};
