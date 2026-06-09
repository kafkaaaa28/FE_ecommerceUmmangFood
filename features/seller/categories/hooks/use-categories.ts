import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ApiCreateCategory, ApiGetCategories, ApiDeleteCategory, ApiUpdateCategory } from '@/features/seller/categories/api/api.client';
import type { CreateCategorySchema, createCategorySchema, UpdateCategorySchema } from '../schema/categories.schema';
import { ResponseCategory } from '../categories.types';
import { getMutationErrorMessage } from '@/lib/api/error/common';

export const categoryKeys = {
  all: ['categories'] as const,
};

export const useGetCategories = () => {
  return useQuery<{ data: ResponseCategory[] }>({
    queryKey: categoryKeys.all,
    queryFn: ApiGetCategories,
    refetchOnWindowFocus: false,
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCategorySchema) => ApiCreateCategory(data),
    onSuccess: () => {
      toast.success('Kategori berhasil ditambahkan!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menambahkan kategori'), { position: 'top-right' });
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCategorySchema }) => ApiUpdateCategory(id, data),
    onSuccess: () => {
      toast.success('Kategori berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui kategori'), { position: 'top-right' });
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ApiDeleteCategory(id),
    onSuccess: () => {
      toast.success('Kategori berhasil dihapus!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error: unknown) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghapus kategori'), { position: 'top-right' });
    },
  });
};
