import Link from 'next/link';
import { CalendarDays, GalleryVerticalEnd, MoreVertical, Package2, PencilLine, Shapes, Tag, Trash2, Wrench } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatDateID } from '@/lib/utils/format';
import { formatProductPriceRange, getProductInventoryState, getProductMediaCount, getProductPrimarySku, getProductStatusMeta, getProductTotalStock, getProductVariantCount } from '../../lib/products.helpers';
import type { Product } from '../../types/products.types';

type ProductCardProps = {
  onDelete: (product: Product) => void;
  onEdit: (product: Product) => void;
  product: Product;
};

function formatOptionalDate(value: string) {
  return value ? formatDateID(value) : '-';
}

export function ProductCard({ onDelete, onEdit, product }: ProductCardProps) {
  const inventoryState = getProductInventoryState(product);
  const statusMeta = getProductStatusMeta(product.status);
  const primarySku = getProductPrimarySku(product);
  const totalVariants = getProductVariantCount(product);
  const totalStock = getProductTotalStock(product);
  const totalMedia = getProductMediaCount(product);
  const showInventoryBadge = inventoryState.label !== statusMeta.label;
  return (
    <Card className="overflow-hidden border-border/70 bg-background/95 shadow-sm">
      <div className="border-b bg-[linear-gradient(180deg,rgba(140,14,40,0.08),rgba(140,14,40,0.02))] p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-cover bg-center text-primary shadow-sm" style={product.imageUrl ? { backgroundImage: `url(${product.imageUrl})` } : undefined}>
              {!product.imageUrl && <Package2 className="h-6 w-6" />}
            </div>

            <div className="min-w-0 space-y-2">
              <div>
                <h3 className="truncate text-lg font-semibold">{product.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{product.category?.name || 'Belum terhubung ke kategori'}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                {showInventoryBadge && <Badge variant={inventoryState.variant}>{inventoryState.label}</Badge>}
                {primarySku && <Badge variant="outline">{primarySku}</Badge>}
                <Badge className="max-w-full" variant="secondary">
                  <span className="truncate">{product.slug}</span>
                </Badge>
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Aksi Produk</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  onEdit(product);
                }}
              >
                <PencilLine className="h-4 w-4" />
                Edit produk
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/seller/products/${product.id}`} className="flex w-full items-center">
                  <Wrench className="h-4 w-4" />
                  Kelola varian & media
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  onDelete(product);
                }}
                variant="destructive"
              >
                <Trash2 className="h-4 w-4" />
                Hapus produk
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <CardContent className="space-y-5 pt-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border bg-muted/30 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Rentang Harga Varian</p>
            <p className="mt-2 text-sm font-semibold">{formatProductPriceRange(product)}</p>
          </div>

          <div className="rounded-2xl border bg-muted/30 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Total Stok Varian</p>
            <p className="mt-2 text-sm font-semibold">{totalVariants > 0 ? `${totalStock} item` : '-'}</p>
          </div>
        </div>

        <div className="grid gap-3 text-sm text-muted-foreground grid-cols-2">
          <div className="flex items-center gap-2">
            <Shapes className="h-4 w-4 text-primary" />
            <span>{totalVariants} varian</span>
          </div>
          <div className="flex items-center gap-2">
            <GalleryVerticalEnd className="h-4 w-4 text-primary" />
            <span>{totalMedia} media</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-primary" />
            <span>{product.category?.name || 'Tanpa kategori'}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" />
            <span className="">Diperbarui {formatOptionalDate(product.updatedAt)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            className="flex-1"
            variant="outline"
            onClick={() => {
              onEdit(product);
            }}
          >
            <PencilLine className="h-4 w-4" />
            Edit
          </Button>
          <Button asChild className="flex-1" variant="secondary">
            <Link href={`/seller/products/${product.id}`}>
              <Wrench className="h-4 w-4" />
              Varian & Media
            </Link>
          </Button>
          <Button
            className="flex-1"
            variant="ghost"
            onClick={() => {
              onDelete(product);
            }}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
            Hapus
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
