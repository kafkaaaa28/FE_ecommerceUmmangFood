import type { ProductMedia } from '../../product-media/types/product-media.types';
import type { ProductVariant } from '../../variants/types/variants.types';

export type PreviewItem = {
  id: string;
  alt: string | null;
  label?: string;
  url: string;
};

export type ImageGalleryState = {
  initialIndex: number;
  items: PreviewItem[];
  title: string;
};

export function getMediaPreviewUrl(mediaItems: ProductMedia[]) {
  const primaryMedia = mediaItems.find((media) => media.isPrimary) ?? mediaItems[0];

  return primaryMedia?.url ?? null;
}

export function getVariantPreviewUrl(variant: ProductVariant) {
  return getMediaPreviewUrl(variant.productMedias) ?? variant.imageUrl;
}

export function buildMediaGallery(media: ProductMedia): ImageGalleryState {
  return {
    title: media.variantId ? 'Preview Media Varian' : 'Preview Media Produk',
    items: [
      {
        id: media.id,
        url: media.url,
        alt: media.alt,
        label: media.isPrimary ? 'Media utama' : `Urutan ${media.sortOrder}`,
      },
    ],
    initialIndex: 0,
  };
}

export function buildProductImageGallery(product: { id: string; imageUrl: string | null; name: string }): ImageGalleryState | null {
  if (!product.imageUrl) {
    return null;
  }

  return {
    title: product.name,
    items: [
      {
        id: `${product.id}-main-image`,
        url: product.imageUrl,
        alt: product.name,
        label: 'Gambar utama produk',
      },
    ],
    initialIndex: 0,
  };
}

export function buildVariantGallery(variant: ProductVariant): PreviewItem[] {
  if (variant.productMedias.length > 0) {
    return variant.productMedias.map((media) => ({
      id: media.id,
      url: media.url,
      alt: media.alt,
      label: media.isPrimary ? 'Media utama' : `Urutan ${media.sortOrder}`,
    }));
  }

  if (variant.imageUrl) {
    return [
      {
        id: `${variant.id}-legacy-image`,
        url: variant.imageUrl,
        alt: variant.variantName,
        label: 'Gambar varian',
      },
    ];
  }

  return [];
}

export function buildVariantImageGallery(variant: ProductVariant): ImageGalleryState | null {
  const items = buildVariantGallery(variant);

  if (items.length === 0) {
    return null;
  }

  return {
    title: `Gambar ${variant.variantName}`,
    items,
    initialIndex: 0,
  };
}
