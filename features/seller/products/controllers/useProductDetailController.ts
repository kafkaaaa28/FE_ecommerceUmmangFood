'use client';

import { useMemo, useState } from 'react';
import type { ProductMedia } from '@/features/seller/product-media/types/product-media.types';
import type { ProductVariant } from '@/features/seller/variants/types/variants.types';
import { buildMediaGallery, buildProductImageGallery, buildVariantImageGallery, type ImageGalleryState } from '../lib/product-detail-gallery';
import type { Product } from '../types/products.types';

export function useProductDetailController(product?: Product | null) {
  const [gallery, setGallery] = useState<ImageGalleryState | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<ProductMedia | null>(null);
  const [mediaToDelete, setMediaToDelete] = useState<ProductMedia | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [variantToDelete, setVariantToDelete] = useState<ProductVariant | null>(null);
  const [stockVariant, setStockVariant] = useState<ProductVariant | null>(null);

  const productLevelMedia = useMemo(() => product?.productMedias ?? [], [product?.productMedias]);
  const variants = useMemo(() => product?.variants ?? [], [product?.variants]);

  const previewMainImage = () => {
    if (!product) {
      return;
    }

    setGallery(buildProductImageGallery(product));
  };

  const previewMedia = (media: ProductMedia) => {
    setGallery(buildMediaGallery(media));
  };

  const previewVariant = (variant: ProductVariant) => {
    setGallery(buildVariantImageGallery(variant));
  };

  const closeGallery = (open: boolean) => {
    if (!open) {
      setGallery(null);
    }
  };

  return {
    closeGallery,
    gallery,
    mediaToDelete,
    previewMainImage,
    previewMedia,
    previewVariant,
    productLevelMedia,
    selectedMedia,
    selectedVariant,
    setMediaToDelete,
    setSelectedMedia,
    setSelectedVariant,
    setStockVariant,
    setVariantToDelete,
    stockVariant,
    variantToDelete,
    variants,
  };
}
