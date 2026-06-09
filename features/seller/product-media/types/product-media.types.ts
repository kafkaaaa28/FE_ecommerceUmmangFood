export type ProductMedia = {
  id: string;
  productId: string;
  variantId: string | null;
  type: string | null;
  url: string;
  alt: string | null;
  sortOrder: number;
  isPrimary: boolean;
  createdAt: string;
};

export type ProductMediaUploadPayload = {
  file: File;
  variantId?: string | null;
  alt?: string | null;
  sortOrder?: number;
  isPrimary?: boolean;
};

export type ProductMediaUpdatePayload = {
  variantId?: string | null;
  alt?: string | null;
  sortOrder?: number;
  isPrimary?: boolean;
};
