export type StoredCheckoutItem = {
  productId: string;
  variantId: string;
  quantity: number;
  productName?: string;
  variantName?: string | null;
  price?: number | null;
  imageUrl?: string | null;
  weightGram?: number | null;
  availableStock?: number;
};

export type ResolvedCheckoutItem = {
  productId: string;
  variantId: string;
  productName: string;
  productSlug: string | null;
  variantName: string;
  quantity: number;
  price: number | null;
  imageUrl: string | null;
  weightGram: number | null;
  availableStock: number;
  isVariantMissing: boolean;
  exceedsStock: boolean;
};
