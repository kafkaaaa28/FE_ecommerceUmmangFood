'use client';

import { ProductVariantCartCard, type ProductVariantCartItemViewModel } from './ProductVariantCartCard';
import type { CartDrawerMode } from './ProductCatalogCard';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
type ProductVariantsCartsProps = {
  items: ProductVariantCartItemViewModel[];
  isCartDrawerOpen: CartDrawerMode;
};

export const ProductVariantsCarts = ({ items, isCartDrawerOpen }: ProductVariantsCartsProps) => {
  const router = useRouter();
  const handleBuyNow = () => {
    const checkoutItems = items
      .filter((item) => item.quantity > 0)
      .map((item) => ({
        productId: item.productId,
        variantId: item.id,
        quantity: item.quantity,
        productName: item.productName,
        variantName: item.variantLabel,
        price: item.price,
        imageUrl: item.imageUrl ?? null,
        weightGram: item.weightGram ?? null,
        availableStock: item.availableStock,
      }));

    if (checkoutItems.length === 0) return;

    sessionStorage.setItem('checkout-items', JSON.stringify(checkoutItems));

    router.push('/checkout');
  };
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <ProductVariantCartCard key={item.id} item={item} isCartDrawerOpen={isCartDrawerOpen} />
        ))}
      </div>
      {isCartDrawerOpen === 'buy' && (
        <div className="mt-3">
          <Button onClick={handleBuyNow} variant="red" className="w-full">
            Beli Sekarang
          </Button>
        </div>
      )}
    </>
  );
};
