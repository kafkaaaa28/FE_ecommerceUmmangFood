import { apiFetchClientData } from '@/lib/api/express.client';
import { normalizeWishlistCollection, normalizeWishlistItem } from '../wishlist.normalizers';
import type { WishlistItem } from '../wishlist.types';

export async function getWishlist(): Promise<WishlistItem[]> {
  const payload = await apiFetchClientData<unknown>('/api/products/wishlists', {
    method: 'GET',
  });

  return normalizeWishlistCollection(payload);
}

export async function addToWishlist(productId: string): Promise<WishlistItem> {
  const payload = await apiFetchClientData<unknown>(`/api/products/wishlists/${productId}`, {
    method: 'POST',
  });

  return normalizeWishlistItem(payload);
}

export async function removeFromWishlist(productId: string) {
  return await apiFetchClientData(`/api/products/wishlists/${productId}`, {
    method: 'DELETE',
  });
}
