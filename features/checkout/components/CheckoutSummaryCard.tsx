import type { AddressListItem } from '@/features/account/address/types/Address.type';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCheckoutAddress } from '../lib/checkout.helpers';

type CheckoutSummaryCardProps = {
  totalItems: number;
  subtotalLabel: string;
  shippingCostLabel: string;
  shippingServiceLabel: string;
  totalWeightLabel: string;
  grandTotalLabel: string;
  selectedAddress: AddressListItem | null;
  buyerNote: string;
  canProceed: boolean;
  isSubmitting?: boolean;
  onPlaceOrder: () => void;
};

export function CheckoutSummaryCard({ totalItems, subtotalLabel, shippingCostLabel, shippingServiceLabel, totalWeightLabel, grandTotalLabel, selectedAddress, buyerNote, canProceed, isSubmitting, onPlaceOrder }: CheckoutSummaryCardProps) {
  return (
    <Card className="lg:sticky lg:top-24">
      <CardHeader>
        <CardTitle>Ringkasan Belanja</CardTitle>
        <CardDescription>Total checkout Anda termasuk ongkir yang dipilih.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">Jumlah item</span>
            <span className="font-medium">{totalItems}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">Subtotal produk</span>
            <span className="font-medium">{subtotalLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">Ongkir</span>
            <span className="font-medium">{shippingCostLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">Total berat</span>
            <span className="font-medium">{totalWeightLabel}</span>
          </div>
        </div>

        <Separator />

        <div className="space-y-2 rounded-2xl bg-muted/50 p-4 text-sm">
          <p className="font-medium text-foreground">Layanan pengiriman</p>
          <p className="leading-6 text-muted-foreground">{shippingServiceLabel}</p>
        </div>

        <div className="space-y-2 rounded-2xl bg-muted/50 p-4 text-sm">
          <p className="font-medium text-foreground">Dikirim ke</p>
          {selectedAddress ? (
            <>
              <p className="text-foreground">
                {selectedAddress.recipientName} | {selectedAddress.phone}
              </p>
              <p className="leading-6 text-muted-foreground">{formatCheckoutAddress(selectedAddress)}</p>
            </>
          ) : (
            <p className="leading-6 text-muted-foreground">Pilih alamat pengiriman untuk melanjutkan checkout.</p>
          )}
        </div>

        {buyerNote ? (
          <div className="space-y-2 rounded-2xl border border-dashed p-4 text-sm">
            <p className="font-medium text-foreground">Catatan pembeli</p>
            <p className="leading-6 text-muted-foreground">{buyerNote}</p>
          </div>
        ) : null}

        <Separator />

        <div className="flex items-center justify-between gap-3">
          <span className="text-base font-medium text-foreground">Total checkout</span>
          <span className="text-xl font-semibold text-foreground">{grandTotalLabel}</span>
        </div>

        <Button className="w-full" disabled={!canProceed || isSubmitting} onClick={onPlaceOrder} variant="red">
          {isSubmitting ? 'Memproses...' : 'Lanjutkan Checkout'}
        </Button>
      </CardContent>
    </Card>
  );
}
