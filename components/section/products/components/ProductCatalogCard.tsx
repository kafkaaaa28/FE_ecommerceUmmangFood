'use client';

import type { MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Eye, Heart, Package, ShoppingCart, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { Product } from '@/features/seller/products/types/products.types';
import { cn } from '@/lib/utils';
import { AppDrawer } from '@/components/common/Drawer';
import { ProductVariantsCartsContainer } from './ProductVariantsCartsContainer';

export type CartDrawerMode = 'cart' | 'buy' | null;

type ProductCatalogCardProps = {
  product: Product;
  primaryImage?: string | null;
  sku?: string | null;
  categoryName: string;
  priceLabel: string;
  variantCount: number;
  totalStock: number;
  isLowStock: boolean;
  isNewArrival: boolean;
  isWishlisted: boolean;
  isWishlistLoading: boolean;

  isCartDrawerOpen: CartDrawerMode;

  isAddToCartPending: boolean;
  productHref: string;
  hasMultipleVariants: boolean;
  setIsCartDrawerOpen: (open: CartDrawerMode) => void;
  onWishlist: (event: MouseEvent<HTMLButtonElement>) => void;
  onAddVariantToCart: (params: { productId: string; variantId: string; quantity: number }) => void;
};

export function ProductCatalogCard({
  product,
  primaryImage,
  sku,
  categoryName,
  priceLabel,
  variantCount,
  totalStock,
  isLowStock,
  isNewArrival,
  isWishlisted,
  isWishlistLoading,
  isCartDrawerOpen,
  isAddToCartPending,
  productHref,
  hasMultipleVariants,
  setIsCartDrawerOpen,
  onWishlist,
  onAddVariantToCart,
}: ProductCatalogCardProps) {
  return (
    <Card className="group flex h-full cursor-pointer flex-col gap-1 overflow-hidden border-0 shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="relative h-50 bg-white">
        {primaryImage ? (
          <Image src={primaryImage} alt={product.name} fill className="scale-130 object-contain object-center transition-transform duration-300 hover:scale-115" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Package className="h-10 w-10 text-gray-400" />
          </div>
        )}

        <div className="absolute left-1.5 top-1.5 z-10 flex flex-col gap-1">
          {isNewArrival && (
            <Badge className="gap-1 border-0 bg-green-500 px-1.5 py-0 text-[10px] text-white">
              <Sparkles className="h-2.5 w-2.5" />
              Baru
            </Badge>
          )}

          {isLowStock && (
            <Badge className="gap-1 border-0 bg-orange-500 px-1.5 py-0 text-[10px] text-white">
              <Clock className="h-2.5 w-2.5" />
              Hampir habis
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="flex-1 p-2">
        <Link href={productHref}>
          <h3 className="line-clamp-1 text-sm font-semibold transition-colors hover:text-primary">{product.name}</h3>
        </Link>

        <div className="mt-1 flex items-center gap-1">
          <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
            {categoryName}
          </Badge>

          {hasMultipleVariants && (
            <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
              {variantCount} varian
            </Badge>
          )}
        </div>

        {product.description && <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{product.description}</p>}

        <div className="mt-2">
          <span className="text-sm font-semibold text-foreground">{priceLabel}</span>
          {sku && <p className="mt-0.5 text-[10px] text-muted-foreground">SKU: {sku}</p>}

          <div className="mt-3 flex gap-3">
            <Button size="icon" variant="outline" className="h-8 w-8 rounded-full hover:shadow-md" onClick={() => setIsCartDrawerOpen('cart')}>
              <ShoppingCart className="h-3.5 w-3.5" />
            </Button>

            <Button size="icon" variant="outline" className="h-8 w-8 rounded-full hover:shadow-md" onClick={onWishlist} disabled={isWishlistLoading}>
              <Heart className={cn('h-3.5 w-3.5 transition-colors', isWishlisted && 'fill-red-500 text-red-500')} />
            </Button>

            <Button size="icon" variant="outline" className="h-8 w-8 rounded-full hover:shadow-md" asChild>
              <Link href={productHref}>
                <Eye className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-2 pt-0">
        <Button onClick={() => setIsCartDrawerOpen('buy')} className="h-8 w-full gap-1.5 text-xs" variant={totalStock === 0 ? 'outline' : 'red'} disabled={totalStock === 0 || isAddToCartPending}>
          <ShoppingCart className="h-3.5 w-3.5" />
          {totalStock === 0 ? 'Stok habis' : isAddToCartPending ? 'Memproses...' : 'Beli'}
        </Button>
      </CardFooter>
      <AppDrawer
        title="Keranjang"
        direction="bottom"
        open={isCartDrawerOpen !== null}
        closeLabel={'kembali'}
        onOpenChange={(open) => {
          if (!open) setIsCartDrawerOpen(null);
        }}
      >
        <ProductVariantsCartsContainer product={product} handleAddToCart={onAddVariantToCart} isCartDrawerOpen={isCartDrawerOpen} />
      </AppDrawer>
    </Card>
  );
}
