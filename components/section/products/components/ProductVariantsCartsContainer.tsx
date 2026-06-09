'use client';

import type { Product } from '@/features/seller/products/types/products.types';
import { useProductVariantsCartController } from '@/hooks/products/use-product-variants-cart-controller';
import { ProductVariantsCarts } from './ProductVariantsCarts';
import type { CartDrawerMode } from './ProductCatalogCard';
type ProductVariantsCartsContainerProps = {
  product: Product;
  handleAddToCart: (params: { productId: string; variantId: string; quantity: number }) => void;
  isCartDrawerOpen: CartDrawerMode;
};
export const ProductVariantsCartsContainer = ({ product, handleAddToCart, isCartDrawerOpen }: ProductVariantsCartsContainerProps) => {
  const items = useProductVariantsCartController({ product, handleAddToCart });
  return <ProductVariantsCarts items={items} isCartDrawerOpen={isCartDrawerOpen} />;
};
