import { Package2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatProductPriceRange, getProductInventoryState, getProductMediaCount, getProductStatusMeta, getProductTotalStock } from '../../lib/products.helpers';
import type { Product } from '../../types/products.types';

type ProductOverviewCardProps = {
  onPreviewMainImage: () => void;
  product: Product;
};

export function ProductOverviewCard({ onPreviewMainImage, product }: ProductOverviewCardProps) {
  const statusMeta = getProductStatusMeta(product.status);
  const inventoryState = getProductInventoryState(product);
  const totalMedia = getProductMediaCount(product);

  return (
    <Card className="overflow-hidden border-border/70">
      <div className="border-b bg-[linear-gradient(180deg,rgba(140,14,40,0.08),rgba(140,14,40,0.02))] p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <button className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl border bg-muted bg-cover bg-center text-primary shadow-sm" onClick={onPreviewMainImage} type="button">
              {product.imageUrl ? <img alt={product.name} className="h-full w-full object-cover" src={product.imageUrl} /> : <Package2 className="h-8 w-8" />}
            </button>

            <div className="min-w-0 space-y-3">
              <div>
                <h1 className="text-2xl font-semibold">{product.name}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{product.category?.name || 'Belum terhubung ke kategori'}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                <Badge variant={inventoryState.variant}>{inventoryState.label}</Badge>
                <Badge variant="secondary">{product.slug}</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6">
        <p className="text-sm leading-7 text-muted-foreground">{product.description || 'Belum ada deskripsi produk. Kamu bisa edit informasi inti produk dari tombol di atas.'}</p>
      </div>

      <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border bg-muted/20 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Rentang Harga</p>
          <p className="mt-2 text-lg font-semibold">{formatProductPriceRange(product)}</p>
        </div>
        <div className="rounded-2xl border bg-muted/20 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Total Stok</p>
          <p className="mt-2 text-lg font-semibold">{getProductTotalStock(product)} item</p>
        </div>
        <div className="rounded-2xl border bg-muted/20 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Varian</p>
          <p className="mt-2 text-lg font-semibold">{product.variants.length}</p>
        </div>
        <div className="rounded-2xl border bg-muted/20 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Media</p>
          <p className="mt-2 text-lg font-semibold">{totalMedia}</p>
        </div>
      </CardContent>
    </Card>
  );
}
