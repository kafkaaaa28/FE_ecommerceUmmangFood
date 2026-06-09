import Image from 'next/image';
import Link from 'next/link';
import type { ResolvedCheckoutItem } from '../types/checkout.types';
import { formatCurrencyID, formatCurrencyIDOrFallback, formatWeightGram } from '@/lib/utils/format';

type CheckoutItemCardProps = {
  item: ResolvedCheckoutItem;
};

export function CheckoutItemCard({ item }: CheckoutItemCardProps) {
  const lineTotal = item.price !== null ? item.price * item.quantity : null;

  return (
    <div className="rounded-2xl border p-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border bg-muted">
          {item.imageUrl ? <Image src={item.imageUrl} alt={item.variantName} fill className="object-cover" /> : <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">No Image</div>}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
            <div>
              {item.productSlug ? (
                <Link className="text-base font-semibold text-foreground hover:text-[#AA3D2F]" href={`/products/${item.productSlug}`}>
                  {item.productName}
                </Link>
              ) : (
                <p className="text-base font-semibold text-foreground">{item.productName}</p>
              )}
              <p className="mt-1 text-sm text-muted-foreground">Varian: {item.variantName}</p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-sm text-muted-foreground">Subtotal</p>
              <p className="text-base font-semibold">{lineTotal !== null ? formatCurrencyID(lineTotal) : 'Harga belum tersedia'}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="rounded-full bg-muted px-3 py-1">Qty {item.quantity}</span>
            <span className="rounded-full bg-muted px-3 py-1">Berat {formatWeightGram(item.weightGram)}</span>
            <span className="rounded-full bg-muted px-3 py-1">Stok tersedia {item.availableStock}</span>
            <span className="rounded-full bg-muted px-3 py-1">{`${formatCurrencyIDOrFallback(item.price, 'Harga belum tersedia')} / item`}</span>
          </div>

          {item.isVariantMissing ? <p className="text-sm text-amber-600">Varian ini tidak ditemukan pada data produk terbaru. Cek kembali sebelum melanjutkan.</p> : null}
          {item.exceedsStock ? <p className="text-sm text-red-600">Jumlah yang dipilih melebihi stok tersedia saat ini.</p> : null}
        </div>
      </div>
    </div>
  );
}
