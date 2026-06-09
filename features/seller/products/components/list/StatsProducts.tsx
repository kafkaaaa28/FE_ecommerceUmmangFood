import { Boxes, GalleryVerticalEnd, PackageCheck, Shapes } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getProductMediaCount, getProductTotalStock } from '../../lib/products.helpers';
import type { Product } from '../../types/products.types';

type StatsProductsProps = {
  products: Product[];
};

export default function StatsProducts({ products }: StatsProductsProps) {
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.status === 'ACTIVE').length;
  const totalVariants = products.reduce((sum, product) => sum + product.variants.length, 0);
  const totalMedias = products.reduce((sum, product) => sum + getProductMediaCount(product), 0);
  const totalStock = products.reduce((sum, product) => sum + getProductTotalStock(product), 0);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
          <PackageCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalProducts}</div>
          <p className="text-xs text-muted-foreground">Seluruh produk yang sudah masuk katalog</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Produk Aktif</CardTitle>
          <Boxes className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeProducts}</div>
          <p className="text-xs text-muted-foreground">{totalStock} total stok dari varian yang sudah tersedia</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Varian</CardTitle>
          <Shapes className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalVariants}</div>
          <p className="text-xs text-muted-foreground">Varian produk yang terhubung ke katalog</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Media</CardTitle>
          <GalleryVerticalEnd className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalMedias}</div>
          <p className="text-xs text-muted-foreground">Foto atau media yang sudah menempel ke produk</p>
        </CardContent>
      </Card>
    </div>
  );
}
