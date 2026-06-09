'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useGetOrder } from '@/features/order/hooks/use-order';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrencyID } from '@/lib/utils/format';
import Image from 'next/image';
import { ArrowLeft, Clock, Loader2, Package } from 'lucide-react';

type SnapWindow = Window & { snap?: { pay: (token: string) => void } };

const STATUS_BADGE: Record<string, string> = {
  PENDING_PAYMENT: 'bg-yellow-100 text-yellow-800',
  PROCESSING: 'bg-blue-100 text-blue-800',
  SHIPPED: 'bg-purple-100 text-purple-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
  EXPIRED: 'bg-gray-100 text-gray-800',
};

const STATUS_LABEL: Record<string, string> = {
  PENDING_PAYMENT: 'Menunggu Pembayaran',
  PROCESSING: 'Diproses',
  SHIPPED: 'Dikirim',
  COMPLETED: 'Selesai',
  CANCELLED: 'Dibatalkan',
  EXPIRED: 'Kadaluarsa',
};

export default function OrderDetailClient({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { data: order, isLoading } = useGetOrder(orderId);
  const hasTriggeredPay = useRef(false);

  useEffect(() => {
    if (hasTriggeredPay.current) return;
    if (order?.payment?.snapToken && order.status === 'PENDING_PAYMENT') {
      const snapScript = document.getElementById('midtrans-snap');
      const snapWindow = window as SnapWindow;
      if (snapScript && snapWindow.snap) {
        snapWindow.snap.pay(order.payment.snapToken);
        hasTriggeredPay.current = true;
      }
    }
  }, [order]);

  if (isLoading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (!order) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Pesanan tidak ditemukan</p>
        <Button variant="outline" className="mt-4" onClick={() => router.push('/orders')}>
          Kembali
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <button onClick={() => router.push('/orders')} className="mb-4 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Pesanan
      </button>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{order.code}</h1>
          <p className="text-sm text-muted-foreground">
            {new Date(order.createdAt).toLocaleDateString('id-ID', {
              year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
            })}
          </p>
        </div>
        <Badge className={STATUS_BADGE[order.status] ?? ''}>
          {STATUS_LABEL[order.status] ?? order.status}
        </Badge>
      </div>

      {order.status === 'PENDING_PAYMENT' && (
        <Card className="mb-6 border-yellow-200 bg-yellow-50">
          <CardContent className="flex items-center gap-3 py-4">
            <Clock className="h-5 w-5 text-yellow-600" />
            <div className="flex-1 text-sm text-yellow-800">
              Menunggu pembayaran. Silakan selesaikan pembayaran melalui jendela Midtrans.
            </div>
            <Button
              size="sm"
              variant="red"
              onClick={() => {
                const snapWindow = window as SnapWindow;
                if (order.payment?.snapToken && snapWindow.snap) {
                  snapWindow.snap.pay(order.payment.snapToken);
                }
              }}
            >
              Bayar Sekarang
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Alamat Pengiriman</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p className="font-medium">{order.namaPenerima} - {order.phone}</p>
            <p className="text-muted-foreground">{order.jalan}</p>
            {(order.kota || order.provinsi) && (
              <p className="text-muted-foreground">{[order.kota, order.provinsi].filter(Boolean).join(', ')}</p>
            )}
            {order.kodePos && <p className="text-muted-foreground">Kode Pos: {order.kodePos}</p>}
          </CardContent>
        </Card>

        {(order.shipCourierCode || order.shipServiceCode) && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pengiriman</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p><span className="text-muted-foreground">Kurir:</span> {order.shipCourierCode?.toUpperCase()}</p>
              <p><span className="text-muted-foreground">Layanan:</span> {order.shipServiceCode}</p>
              {order.shipEtd && <p><span className="text-muted-foreground">Estimasi:</span> {order.shipEtd}</p>}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Item Pesanan ({order.items.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.productName} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      <Package className="h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.productName}</p>
                  <p className="text-xs text-muted-foreground">{item.variantName}</p>
                  <p className="text-xs text-muted-foreground">{item.quantity} x {formatCurrencyID(item.unitPrice)}</p>
                </div>
                <p className="text-sm font-semibold">{formatCurrencyID(item.lineTotal)}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {order.notes && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Catatan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{order.notes}</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="space-y-2 pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrencyID(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Ongkos Kirim</span>
              <span>{formatCurrencyID(order.shippingFee)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span>{formatCurrencyID(order.total)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
