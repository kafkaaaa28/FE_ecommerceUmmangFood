// features/account/address/hooks/use-address.ts
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import { ApiCreateAddress, deleteAddress, getAddresses, searchDestinations, updateAddress } from '@/features/account/address/api/api.client';
import type { CreateAddressSchema, UpdateAddressSchema } from '../schema/address.schema';

type DestinationItem = {
  id: string;
  name: string;
  district: string;
  city: string;
  provinsi: string;
  districtId: string | null;
  cityId: string | null;
  provinceId: string | null;
};

export const addressKeys = {
  all: ['addresses'] as const,
};

export const useAddress = () => {
  const [destinations, setDestinations] = useState<DestinationItem[]>([]);

  const fetchDestinations = async (query: string) => {
    if (!query) {
      setDestinations([]);
      return;
    }

    const res = await searchDestinations(query);
    setDestinations(res.data.data);
  };

  return { destinations, fetchDestinations };
};

export const useGetAddresses = () => {
  const { data: session } = useSession();
  const token = session?.accessToken;

  return useQuery({
    queryKey: addressKeys.all,
    queryFn: () => getAddresses(token!),
    enabled: Boolean(token),
    refetchOnWindowFocus: false,
  });
};

export const useCreateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAddressSchema) => ApiCreateAddress(data),
    onSuccess: () => {
      toast.success('Alamat berhasil ditambahkan!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
    },
    onError: (error: { message?: string }) => {
      toast.error(error.message ?? 'Gagal menambahkan alamat', { position: 'top-right' });
    },
  });
};

export const useUpdateAddress = () => {
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const token = session?.accessToken;

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAddressSchema }) => updateAddress(id, data, token!),
    onSuccess: () => {
      toast.success('Alamat berhasil diperbarui!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
    },
    onError: (error: { message?: string }) => {
      toast.error(error.message ?? 'Gagal memperbarui alamat', { position: 'top-right' });
    },
  });
};

export const useDeleteAddress = () => {
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const token = session?.accessToken;

  return useMutation({
    mutationFn: (id: string) => deleteAddress(id, token!),
    onSuccess: () => {
      toast.success('Alamat berhasil dihapus!', { position: 'top-right' });
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
    },
    onError: (error: { message?: string }) => {
      toast.error(error.message ?? 'Gagal menghapus alamat', { position: 'top-right' });
    },
  });
};
