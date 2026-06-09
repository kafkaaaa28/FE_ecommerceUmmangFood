import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMutationErrorMessage } from '@/lib/api/error/common';
import { addToCart, deleteCartItem, getCart, updateCartItemQuantity } from '../api/api.client';
import type { CartItemCreateInput, CartItemDeleteInput, CartItemUpdateInput, CartResponse } from '../cart.types';

export const cartKeys = {
  all: ['cart'] as const,
};

type CartQueryOptions = {
  enabled?: boolean;
};

export const useGetCart = (options?: CartQueryOptions) =>
  useQuery<CartResponse>({
    queryKey: cartKeys.all,
    queryFn: getCart,
    enabled: options?.enabled ?? true,
  });

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data?: Partial<CartItemCreateInput> }) => addToCart(productId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.all,
      });
      toast.success('Produk berhasil ditambahkan ke keranjang');
    },
    onError: (error) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menambahkan produk ke keranjang'));
    },
  });
};

export const useUpdateCartItemQuantity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data: CartItemUpdateInput }) => updateCartItemQuantity(productId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.all,
      });
      toast.success('Jumlah produk di keranjang berhasil diperbarui');
    },
    onError: (error) => {
      toast.error(getMutationErrorMessage(error, 'Gagal memperbarui jumlah produk di keranjang'));
    },
  });
};

export const useDeleteCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data: CartItemDeleteInput }) => deleteCartItem(productId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.all,
      });
      toast.success('Produk berhasil dihapus dari keranjang');
    },
    onError: (error) => {
      toast.error(getMutationErrorMessage(error, 'Gagal menghapus produk dari keranjang'));
    },
  });
};
