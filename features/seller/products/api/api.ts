import { apiFetchPublic } from '@/lib/api/express.server';
import { buildProductsQueryString } from './api.client';
import { normalizeProductCollection } from '../lib/products.normalizers';
import type { Product, ProductListQuery } from '../types/products.types';

export async function ApiGetProductsPublic(query?: ProductListQuery): Promise<Product[]> {
  try {
    const response = await apiFetchPublic(`/public/products${buildProductsQueryString(query)}`, {
      method: 'GET',
    });

    if (!response.ok) {
      return [];
    }

    return normalizeProductCollection(response.data);
  } catch {
    return [];
  }
}
