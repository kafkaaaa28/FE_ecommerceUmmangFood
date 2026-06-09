'use client';

import { useState, type MouseEvent } from 'react';
import { toast } from 'sonner';
import { useAuthSession } from '@/features/auth/hooks/use-auth-session';
import { useAddToCart } from '@/features/seller/cart/hooks/use-cart';
import { formatProductPriceRange, getProductCategoryName, getProductPrimaryImage, getProductPrimarySku, getProductTotalStock, getProductVariantCount, isProductLowStock, isProductNew } from '@/features/seller/products/lib/products.helpers';
import type { Product } from '@/features/seller/products/types/products.types';
import { useGetWishlist, useWishlistToggle } from '@/features/seller/wishlist/hooks/usewishlist';

type UseProductCatalogCardControllerParams = {
  product: Product;
};

export const useProductCatalogCardController = ({ product }: UseProductCatalogCardControllerParams) => {
  const { isAuthenticated } = useAuthSession();
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<'cart' | 'buy' | null>(null);
  const addToCartMutation = useAddToCart();
  const { data: wishlist } = useGetWishlist({
    enabled: isAuthenticated,
  });
  const { toggleWishlist, isLoading: isWishlistLoading } = useWishlistToggle();

  const isWishlisted = wishlist?.some((item) => item.product.id === product.id) ?? false;
  const totalStock = getProductTotalStock(product);
  const variantCount = getProductVariantCount(product);

  const handleAddToCart = ({ productId, variantId, quantity }: { productId: string; variantId: string; quantity: number }) => {
    if (!isAuthenticated) {
      toast.error('Silakan login untuk menambahkan produk ke keranjang');
      return;
    }

    addToCartMutation.mutate({
      productId,
      data: {
        variantId,
        quantity,
      },
    });
  };

  return {
    product,
    primaryImage: getProductPrimaryImage(product),
    sku: getProductPrimarySku(product),
    categoryName: getProductCategoryName(product),
    priceLabel: formatProductPriceRange(product),
    variantCount,
    totalStock,
    isLowStock: isProductLowStock(product),
    isNewArrival: isProductNew(product),
    isWishlisted,
    isWishlistLoading,
    isCartDrawerOpen,
    isAddToCartPending: addToCartMutation.isPending,
    productHref: `/products/${product.slug}`,
    hasMultipleVariants: variantCount > 1,
    setIsCartDrawerOpen,
    onWishlist: (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();

      if (!isAuthenticated) {
        toast.error('Silakan login untuk menyimpan wishlist');
        return;
      }

      toggleWishlist(product.id, isWishlisted);
    },
    onAddVariantToCart: handleAddToCart,
  };
};
