import { ShieldCheck, ShoppingBag, Truck } from 'lucide-react';

type CheckoutHeaderProps = {
  totalItems: number;
  totalWeightLabel: string;
};

export function CheckoutHeader({ totalItems, totalWeightLabel }: CheckoutHeaderProps) {
  return (
    <section className="space-y-2">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#AA3D2F]">Checkout</p>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Lengkapi pesanan Anda</h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">Pilih alamat pengiriman, cek ulang varian yang dibeli, lalu lanjutkan ke proses pemesanan berikutnya.</p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-2">
            <ShoppingBag className="h-3.5 w-3.5" />
            {totalItems} item
          </div>
          <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-2">
            <Truck className="h-3.5 w-3.5" />
            {totalWeightLabel}
          </div>
          <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-2">
            <ShieldCheck className="h-3.5 w-3.5" />
            Siap review
          </div>
        </div>
      </div>
    </section>
  );
}
