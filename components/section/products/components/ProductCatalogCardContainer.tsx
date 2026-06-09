'use client';

import type { Product } from '@/features/seller/products/types/products.types';
import { useProductCatalogCardController } from '@/hooks/products/use-product-catalog-card-controller';
import { ProductCatalogCard } from './ProductCatalogCard';

type ProductCatalogCardContainerProps = {
  product: Product;
};

export const ProductCatalogCardContainer = ({ product }: ProductCatalogCardContainerProps) => {
  const controller = useProductCatalogCardController({ product });

  return <ProductCatalogCard {...controller} />;
};
