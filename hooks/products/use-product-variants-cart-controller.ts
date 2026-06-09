'use client';

import { useState } from 'react';
import type { Product } from '@/features/seller/products/types/products.types';
import { formatCurrencyIDOrFallback } from '@/lib/utils/format';

type UseProductVariantsCartControllerParams = {
  product: Product;
  handleAddToCart: (params: { productId: string; variantId: string; quantity: number }) => void;
};

const getAvailableStock = (variant: Product['variants'][number]) => {
  const stock = variant.inventory?.onHand ?? 0;
  const reserved = variant.inventory?.reserved ?? 0;

  return Math.max(stock - reserved, 0);
};

export const useProductVariantsCartController = ({ product, handleAddToCart }: UseProductVariantsCartControllerParams) => {
  const [variantQuantities, setVariantQuantities] = useState<Record<string, number>>({});

  const getQuantity = (variantId: string) => variantQuantities[variantId] ?? 0;

  const updateQuantity = (variantId: string, nextQuantity: number) => {
    setVariantQuantities((prev) => ({
      ...prev,
      [variantId]: Math.max(nextQuantity, 0),
    }));
  };

  return product.variants.map((variant) => {
    const quantity = getQuantity(variant.id);
    const availableStock = getAvailableStock(variant);
    const isOutOfStock = availableStock <= 0;

    return {
      id: variant.id,
      productId: product.id,
      productName: product.name,
      variantLabel: variant.variantName ?? '-',
      price: variant.price,
      priceLabel: formatCurrencyIDOrFallback(variant.price, 'Rp N/A'),
      weightGram: variant.weightGram,
      availableStock,
      imageUrl: product.imageUrl ?? variant.imageUrl,
      quantity,
      canDecrease: quantity > 0,
      canIncrease: !isOutOfStock && quantity < availableStock,
      canAddToCart: quantity > 0 && !isOutOfStock,
      onDecrease: () => updateQuantity(variant.id, quantity - 1),
      onIncrease: () => updateQuantity(variant.id, quantity + 1),
      onAddToCart: () => {
        if (quantity <= 0) return;

        handleAddToCart({
          productId: product.id,
          variantId: variant.id,
          quantity,
        });
      },
    };
  });
};
