import { apiFetchClientData } from '@/lib/api/express.client';
import { normalizeCart } from '../cart.normalizers';
import type { CartItemCreateInput, CartItemDeleteInput, CartItemUpdateInput, CartResponse } from '../cart.types';

export async function getCart(): Promise<CartResponse> {
  const payload = await apiFetchClientData<unknown>('/api/products/carts', {
    method: 'GET',
  });

  return normalizeCart(payload);
}

export async function addToCart(productId: string, data?: Partial<CartItemCreateInput>): Promise<CartResponse> {
  const payload = await apiFetchClientData<unknown>(`/api/products/carts/${productId}`, {
    method: 'POST',
    body: JSON.stringify(data ?? {}),
  });

  return normalizeCart(payload);
}

export async function updateCartItemQuantity(productId: string, data: CartItemUpdateInput): Promise<CartResponse> {
  const payload = await apiFetchClientData<unknown>(`/api/products/carts/${productId}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });

  return normalizeCart(payload);
}

export async function deleteCartItem(productId: string, data: CartItemDeleteInput): Promise<CartResponse> {
  const payload = await apiFetchClientData<unknown>(`/api/products/carts/${productId}`, {
    method: 'DELETE',
    body: JSON.stringify(data),
  });

  return normalizeCart(payload);
}
