'use client';

import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { CartDrawerMode } from './ProductCatalogCard';

export type ProductVariantCartItemViewModel = {
  id: string;
  productId: string;
  productName: string;
  variantLabel: string;
  price: number | null;
  priceLabel: string;
  weightGram?: number | null;
  availableStock: number;
  imageUrl?: string | null;
  quantity: number;
  canDecrease: boolean;
  canIncrease: boolean;
  canAddToCart: boolean;
  onDecrease: () => void;
  onIncrease: () => void;
  onAddToCart: () => void;
};

type ProductVariantCartCardProps = {
  item: ProductVariantCartItemViewModel;
  isCartDrawerOpen: CartDrawerMode;
};

export const ProductVariantCartCard = ({ item, isCartDrawerOpen }: ProductVariantCartCardProps) => {
  return (
    <Card className="space-y-4 p-3">
      <div className="flex items-start gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border sm:h-[72px] sm:w-[72px]">
          {item.imageUrl ? <Image src={item.imageUrl} alt={item.variantLabel} fill className="object-cover" /> : <div className="flex h-full w-full items-center justify-center bg-muted text-[10px] text-muted-foreground">No Image</div>}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <p className="line-clamp-1 text-sm font-medium">{item.productName}</p>
          <p className="line-clamp-1 text-xs text-muted-foreground">Varian: {item.variantLabel}</p>
          <p className="text-sm font-semibold">{item.priceLabel}</p>
          <p className="text-xs text-muted-foreground">Stok: {item.availableStock}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button size="icon" variant="outline" className="h-8 w-8" disabled={!item.canDecrease} onClick={item.onDecrease}>
            -
          </Button>

          <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>

          <Button size="icon" variant="outline" className="h-8 w-8" disabled={!item.canIncrease} onClick={item.onIncrease}>
            +
          </Button>
        </div>
        {isCartDrawerOpen === 'cart' && (
          <Button size="sm" disabled={!item.canAddToCart} onClick={item.onAddToCart}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Tambah
          </Button>
        )}
      </div>
    </Card>
  );
};
