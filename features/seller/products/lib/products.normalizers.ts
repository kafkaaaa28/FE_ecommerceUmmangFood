import { createSlug } from '@/lib/utils/text';
import { asNullableString, asRecord, asString, unwrapDataPayload } from '../../../../lib/utils/normalizer.helpers';
import { normalizeProductMediaCollection } from '../../product-media/lib/product-media.normalizers';
import type { ProductMedia } from '../../product-media/types/product-media.types';
import { normalizeProductVariantCollection } from '../../variants/lib/variant.normalizers';
import type { ProductVariant } from '../../variants/types/variants.types';
import type { Product, ProductCategorySummary, ProductStatus } from '../types/products.types';

function normalizeStatus(value: unknown): ProductStatus {
  if (value === 'ACTIVE' || value === 'INACTIVE' || value === 'DRAFT') {
    return value;
  }

  return 'DRAFT';
}

function normalizeCategory(value: unknown): ProductCategorySummary | null {
  const record = asRecord(value);

  if (!record) {
    return null;
  }

  const id = asString(record.id ?? record.categoryId);
  const name = asString(record.name);

  if (!id && !name) {
    return null;
  }

  return {
    id: id || name,
    name: name || 'Tanpa kategori',
    slug: asNullableString(record.slug),
  };
}

function pickPrimaryImage(productMedias: ProductMedia[], variants: ProductVariant[]) {
  const primaryMedia = productMedias.find((media) => media.isPrimary) ?? productMedias[0];

  if (primaryMedia?.url) {
    return primaryMedia.url;
  }

  const variantPrimaryMedia = variants.flatMap((variant) => variant.productMedias).find((media) => media.isPrimary);

  if (variantPrimaryMedia?.url) {
    return variantPrimaryMedia.url;
  }

  const variantImage = variants.find((variant) => variant.imageUrl)?.imageUrl;

  return variantImage ?? null;
}

export function normalizeProduct(value: unknown): Product {
  const record = asRecord(unwrapDataPayload(value));

  if (!record) {
    return {
      id: '',
      name: 'Produk tanpa nama',
      slug: 'produk-tanpa-nama',
      description: null,
      status: 'DRAFT',
      categoryId: null,
      category: null,
      productMedias: [],
      variants: [],
      imageUrl: null,
      createdAt: '',
      updatedAt: '',
    };
  }

  const name = asString(record.name) || 'Produk tanpa nama';
  const category = normalizeCategory(record.category);
  const productMedias = normalizeProductMediaCollection(record.productMedias ?? record.media);
  const variants = normalizeProductVariantCollection(record.variants);

  return {
    id: asString(record.id ?? record.productId ?? record.slug ?? name),
    name,
    slug: asString(record.slug) || createSlug(name) || 'produk',
    description: asNullableString(record.description),
    status: normalizeStatus(record.status),
    categoryId: asNullableString(record.categoryId ?? category?.id),
    category,
    productMedias,
    variants,
    imageUrl: pickPrimaryImage(productMedias, variants),
    createdAt: asString(record.createdAt),
    updatedAt: asString(record.updatedAt ?? record.createdAt),
  };
}

export function normalizeProductCollection(value: unknown): Product[] {
  const payload = unwrapDataPayload(value);

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map(normalizeProduct);
}
