'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGetOrder } from '@/features/order/hooks/use-order';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react';

export default function PaymentCallbackClient({ orderId, status }: { orderId: string; status: string }) {
  const router = useRouter();
  const { data: order, isLoading } = useGetOrder(orderId);

  useEffect(() => {
    if (order?.payment?.snapToken && status === 'finish') {
      const snapScript = document.getElementById('midtrans-snap');
      if (snapScript && (window as any).snap) {
        (window as any).snap.pay(order.payment.snapToken);
      }
    }
  }, [order, status]);

  if (isLoading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (status === 'finish') {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <Card className="text-center">
          <CardHeader>
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <CardTitle className="text-xl">Pembayaran Berhasil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Pesanan {order?.code} sedang diproses.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="red" onClick={() => router.push('/orders')}>
                Lihat Pesanan
              </Button>
              <Button variant="outline" onClick={() => router.push('/')}>
                Kembali Beranda
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  if (status === 'cancel') {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <Card className="text-center">
          <CardHeader>
            <XCircle className="mx-auto h-16 w-16 text-red-500" />
            <CardTitle className="text-xl">Pembayaran Dibatalkan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Pembayaran untuk {order?.code} dibatalkan.
            </p>
            <Button variant="red" onClick={() => router.push('/orders')}>
              Coba Lagi
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <Card className="text-center">
        <CardHeader>
          <Clock className="mx-auto h-16 w-16 text-yellow-500" />
          <CardTitle className="text-xl">Menunggu Pembayaran</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Status pembayaran untuk {order?.code} belum diketahui.
          </p>
          <Button variant="red" onClick={() => router.push(`/orders`)}>
            Cek Pesanan
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
