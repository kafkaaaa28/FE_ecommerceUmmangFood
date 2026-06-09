import Link from 'next/link';
import { Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ResolvedCheckoutItem } from '../types/checkout.types';
import { CheckoutItemCard } from './CheckoutItemCard';

type CheckoutItemsSectionProps = {
  items: ResolvedCheckoutItem[];
  isLoading: boolean;
  hasSyncError: boolean;
};

export function CheckoutItemsSection({ items, isLoading, hasSyncError }: CheckoutItemsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5 text-[#AA3D2F]" />
          Produk & Varian
        </CardTitle>
        <CardDescription>Ringkasan item yang dibawa dari tombol beli sekarang. Data terbaru produk akan disinkronkan otomatis.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed px-4 py-5 text-sm text-muted-foreground">
            Belum ada item checkout. Pilih produk dari katalog terlebih dahulu.
            <div className="mt-4">
              <Button asChild variant="outline">
                <Link href="/">Kembali belanja</Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            {isLoading ? <p className="text-xs text-muted-foreground">Menyinkronkan detail produk terbaru...</p> : null}
            {hasSyncError ? <p className="text-xs text-amber-600">Sebagian data produk tidak bisa diperbarui. Snapshot terakhir tetap ditampilkan.</p> : null}

            <div className="space-y-4">
              {items.map((item) => (
                <CheckoutItemCard key={`${item.productId}-${item.variantId}`} item={item} />
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
