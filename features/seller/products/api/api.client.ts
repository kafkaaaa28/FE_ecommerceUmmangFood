import { apiFetchClientData } from '@/lib/api/express.client';
import { normalizeProduct, normalizeProductCollection } from '../lib/products.normalizers';
import type { Product, ProductListQuery, ProductPayload } from '../types/products.types';

export function buildProductsQueryString(query?: ProductListQuery) {
  const params = new URLSearchParams();

  if (query?.categoryId) {
    params.set('categoryId', query.categoryId);
  }

  if (query?.status) {
    params.set('status', query.status);
  }

  const queryString = params.toString();

  return queryString ? `?${queryString}` : '';
}

export async function ApiGetProducts(query?: ProductListQuery): Promise<Product[]> {
  const payload = await apiFetchClientData<unknown>(`/api/products${buildProductsQueryString(query)}`, {
    method: 'GET',
  });
  return normalizeProductCollection(payload);
}

export async function ApiGetProductById(productId: string): Promise<Product> {
  const payload = await apiFetchClientData<unknown>(`/api/products/${productId}`, {
    method: 'GET',
  });

  return normalizeProduct(payload);
}

export async function ApiCreateProduct(data: ProductPayload): Promise<Product> {
  const payload = await apiFetchClientData<unknown>('/api/products', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  return normalizeProduct(payload);
}

export async function ApiUpdateProduct(productId: string, data: ProductPayload): Promise<Product> {
  const payload = await apiFetchClientData<unknown>(`/api/products/${productId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  return normalizeProduct(payload);
}

export async function ApiDeleteProduct(productId: string): Promise<void> {
  await apiFetchClientData<unknown>(`/api/products/${productId}`, {
    method: 'DELETE',
  });
}
