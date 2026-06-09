import type { ProductMedia } from '../../product-media/types/product-media.types';

export type InventorySummary = {
  id: string;
  onHand: number | null;
  reserved: number | null;
  reorderLevel: number | null;
};

export type ProductVariant = {
  id: string;
  productId: string;
  sku: string;
  variantName: string;
  price: number | null;
  weightGram: number | null;
  isActive: boolean;
  imageUrl: string | null;
  productMedias: ProductMedia[];
  inventory: InventorySummary | null;
};

export type ProductVariantPayload = {
  sku: string;
  variantName: string;
  price: number | string;
  weightGram?: number | null;
  isActive?: boolean;
  onHand: number;
  reserved: number;
  reorderLevel: number;
};
export type ProductVariantUpdatePayload = {
  id?: string | null;
  sku: string;
  variantName: string;
  price: number | string;
  weightGram?: number | null;
  isActive?: boolean;
  reorderLevel: number;
};
