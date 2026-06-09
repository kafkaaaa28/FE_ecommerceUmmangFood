import type { ProductMediaUploadPayload } from '../types/product-media.types';

export const PRODUCT_LEVEL_MEDIA_VALUE = '__product_level__';

export function toMediaVariantSelectValue(value: string | null | undefined) {
  return value ? value : PRODUCT_LEVEL_MEDIA_VALUE;
}

export function fromMediaVariantSelectValue(value: string) {
  return value === PRODUCT_LEVEL_MEDIA_VALUE ? '' : value;
}

export function buildProductMediaFormData(data: ProductMediaUploadPayload) {
  const formData = new FormData();
  formData.append('file', data.file);

  if (data.variantId) {
    formData.append('variantId', data.variantId);
  }

  if (data.alt) {
    formData.append('alt', data.alt);
  }

  if (typeof data.sortOrder === 'number') {
    formData.append('sortOrder', String(data.sortOrder));
  }

  if (typeof data.isPrimary === 'boolean') {
    formData.append('isPrimary', String(data.isPrimary));
  }

  return formData;
}
