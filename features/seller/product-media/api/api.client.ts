import { apiFetchClientData } from '@/lib/api/express.client';
import { buildProductMediaFormData } from '../lib/product-media.helpers';
import { normalizeProductMedia } from '../lib/product-media.normalizers';
import type { ProductMedia, ProductMediaUpdatePayload, ProductMediaUploadPayload } from '../types/product-media.types';

export async function ApiUploadProductMedia(productId: string, data: ProductMediaUploadPayload): Promise<ProductMedia> {
  const payload = await apiFetchClientData<unknown>(`/api/products/${productId}/media/upload`, {
    method: 'POST',
    body: buildProductMediaFormData(data),
  });

  return normalizeProductMedia(payload);
}

export async function ApiUpdateProductMedia(mediaId: string, data: ProductMediaUpdatePayload): Promise<ProductMedia> {
  const payload = await apiFetchClientData<unknown>(`/api/products/media/${mediaId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  return normalizeProductMedia(payload);
}

export async function ApiDeleteProductMedia(mediaId: string): Promise<void> {
  await apiFetchClientData<unknown>(`/api/products/media/${mediaId}`, {
    method: 'DELETE',
  });
}
