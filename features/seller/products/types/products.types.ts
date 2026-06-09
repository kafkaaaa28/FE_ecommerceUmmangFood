import type { ProductMedia } from '../../product-media/types/product-media.types';
import type { ProductVariant } from '../../variants/types/variants.types';

export type ProductStatus = 'DRAFT' | 'ACTIVE' | 'INACTIVE';

export type ProductListQuery = {
  categoryId?: string;
  status?: ProductStatus;
};

export type ProductCategorySummary = {
  id: string;
  name: string;
  slug?: string | null;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: ProductStatus;
  categoryId: string | null;
  category: ProductCategorySummary | null;
  productMedias: ProductMedia[];
  variants: ProductVariant[];
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ProductPayload = {
  name: string;
  slug: string;
  description?: string | null;
  status?: ProductStatus;
  categoryId?: string | null;
};

export type ProductFormValues = {
  name: string;
  description: string;
  status: ProductStatus;
  categoryId: string;
};

export type ProductBadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'danger' | 'success' | 'warning';
