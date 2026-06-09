import { GalleryVerticalEnd, Package2, Shapes, Tag, Warehouse } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateID } from '@/lib/utils/format';
import { getProductMediaCount, getProductTotalStock } from '../../lib/products.helpers';
import type { Product } from '../../types/products.types';

type ProductSummaryCardProps = {
  product: Product;
};

function formatOptionalDate(value: string) {
  return value ? formatDateID(value) : '-';
}

export function ProductSummaryCard({ product }: ProductSummaryCardProps) {
  const totalMedia = getProductMediaCount(product);

  return (
    <Card className="border-border/70">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Tag className="h-4 w-4 text-primary" />
          Ringkasan Produk
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Shapes className="h-4 w-4 text-primary" />
          <span>{product.variants.length} varian tersimpan</span>
        </div>
        <div className="flex items-center gap-2">
          <GalleryVerticalEnd className="h-4 w-4 text-primary" />
          <span>{totalMedia} total media produk + varian</span>
        </div>
        <div className="flex items-center gap-2">
          <Warehouse className="h-4 w-4 text-primary" />
          <span>{getProductTotalStock(product)} total stok digudang</span>
        </div>
        <div className="flex items-center gap-2">
          <Package2 className="h-4 w-4 text-primary" />
          <span>Diperbarui {formatOptionalDate(product.updatedAt)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
