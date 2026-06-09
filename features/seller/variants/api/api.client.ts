import { apiFetchClientData } from '@/lib/api/express.client';
import { normalizeProductVariant } from '../lib/variant.normalizers';
import type { ProductVariant, ProductVariantPayload, ProductVariantUpdatePayload } from '../types/variants.types';

export async function ApiCreateVariant(productId: string, data: ProductVariantPayload): Promise<ProductVariant> {
  const payload = await apiFetchClientData<unknown>(`/api/products/${productId}/variants`, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  return normalizeProductVariant(payload);
}

export async function ApiUpdateVariant(variantId: string, data: ProductVariantUpdatePayload): Promise<ProductVariant> {
  const payload = await apiFetchClientData<ProductVariant>(`/api/products/variants/${variantId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  return normalizeProductVariant(payload);
}

export async function ApiDeleteVariant(variantId: string): Promise<void> {
  await apiFetchClientData<unknown>(`/api/products/variants/${variantId}`, {
    method: 'DELETE',
  });
}
