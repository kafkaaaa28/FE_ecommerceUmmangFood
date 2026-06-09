import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMutationErrorMessage } from '@/lib/api/error/common';
import { addToWishlist, getWishlist, removeFromWishlist } from '../api/api.client';
import type { WishlistItem } from '../wishlist.types';

export const wishlistKeys = {
  all: ['wishlist'] as const,
};

type WishlistQueryOptions = {
  enabled?: boolean;
};

export const useGetWishlist = (options?: WishlistQueryOptions) =>
  useQuery<WishlistItem[]>({
    queryKey: wishlistKeys.all,
    queryFn: getWishlist,
    enabled: options?.enabled ?? true,
  });

export const useAddToWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => addToWishlist(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: wishlistKeys.all,
      });
      toast.success('Berhasil ditambahkan ke wishlist');
    },

    onError: (error) => {
      toast.error(getMutationErrorMessage(error, 'gagal menambahkan ke wishlist'));
    },
  });
};

export const useRemoveFromWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => removeFromWishlist(productId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: wishlistKeys.all,
      });

      toast.success('Berhasil dihapus dari wishlist');
    },

    onError: (error) => {
      toast.error(getMutationErrorMessage(error, 'gagal menghapus dari wishlist'));
    },
  });
};
export const useWishlistToggle = () => {
  const addWishlist = useAddToWishlist();
  const removeWishlist = useRemoveFromWishlist();

  const toggleWishlist = (productId: string, isWishlisted: boolean) => {
    if (isWishlisted) {
      removeWishlist.mutate(productId);
    } else {
      addWishlist.mutate(productId);
    }
  };

  return {
    toggleWishlist,
    isLoading: addWishlist.isPending || removeWishlist.isPending,
  };
};
