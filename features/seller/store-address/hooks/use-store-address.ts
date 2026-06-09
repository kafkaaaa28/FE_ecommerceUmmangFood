'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { createStoreAddress, getStoreAddress } from '../api/api.client';
import type { CreateStoreAddressSchema } from '../schema/store-address.schema';
import type { StoreAddress } from '../types/store-address.types';

export const storeAddressKeys = {
  all: ['store-address'] as const,
  detail: () => [...storeAddressKeys.all, 'detail'] as const,
};

export const useCreateStoreAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStoreAddressSchema) => createStoreAddress(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: storeAddressKeys.all,
      });

      toast.success('Alamat toko berhasil disimpan', {
        position: 'top-right',
      });
    },

    onError: (error: Error) => {
      toast.error(error.message || 'Gagal menyimpan alamat toko', {
        position: 'top-right',
      });
    },
  });
};

type StoreAddressQueryOptions = {
  enabled?: boolean;
};

export const useGetStoreAddress = (options?: StoreAddressQueryOptions) => {
  return useQuery<StoreAddress | null>({
    queryKey: storeAddressKeys.detail(),
    queryFn: getStoreAddress,
    enabled: options?.enabled ?? true,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
  });
};
