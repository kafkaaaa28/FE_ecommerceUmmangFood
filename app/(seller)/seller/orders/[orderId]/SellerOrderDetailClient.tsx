'use client';

import { useRouter } from 'next/navigation';
import { useGetSellerOrder, useUpdateOrderStatus } from '@/features/order/seller/hooks/use-seller-orders';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrencyID } from '@/lib/utils/format';
import { ArrowLeft, Loader2, Package, Truck, CheckCircle } from 'lucide-react';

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

export default function SellerOrderDetailClient({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { data: order, isLoading } = useGetSellerOrder(orderId);
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateOrderStatus();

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
        <Button variant="outline" className="mt-4" onClick={() => router.push('/seller/orders')}>
          Kembali
        </Button>
      </main>
    );
  }

  const handleStatusUpdate = (newStatus: string) => {
    updateStatus({ orderId, status: newStatus });
  };

  const nextAction = (() => {
    if (order.status === 'PROCESSING') {
      return { label: 'Kirim Pesanan', status: 'SHIPPED', icon: Truck };
    }
    if (order.status === 'SHIPPED') {
      return { label: 'Selesaikan Pesanan', status: 'COMPLETED', icon: CheckCircle };
    }
    return null;
  })();

  return (
    <main className="min-h-screen bg-[#F6F6F8] py-8">
      <div className="mx-auto max-w-4xl px-4 md:px-6 lg:px-8">
        <button onClick={() => router.push('/seller/orders')} className="mb-4 flex items-center gap-1 text-sm text-[#6B4C55] hover:text-[#31111A]">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Pesanan
        </button>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#31111A]">{order.code}</h1>
            <p className="text-sm text-[#6B4C55]">
              {new Date(order.createdAt).toLocaleDateString('id-ID', {
                year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
              })}
            </p>
          </div>
          <Badge className={STATUS_BADGE[order.status] ?? ''}>
            {STATUS_LABEL[order.status] ?? order.status}
          </Badge>
        </div>

        <div className="grid gap-6">
          <Card className="border-[#E8D8DE]">
            <CardHeader>
              <CardTitle className="text-base text-[#31111A]">Informasi Pembeli</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><span className="text-[#6B4C55]">Nama:</span> {order.namaPenerima}</p>
              <p><span className="text-[#6B4C55]">No. HP:</span> {order.phone}</p>
              {order.buyer && (
                <p><span className="text-[#6B4C55]">Email:</span> {order.buyer.email}</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-[#E8D8DE]">
            <CardHeader>
              <CardTitle className="text-base text-[#31111A]">Alamat Pengiriman</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p>{order.jalan}</p>
              {order.kota && <p>{order.kota}</p>}
              {order.provinsi && <p>{order.provinsi}</p>}
              {order.kodePos && <p>Kode Pos: {order.kodePos}</p>}
            </CardContent>
          </Card>

          <Card className="border-[#E8D8DE]">
            <CardHeader>
              <CardTitle className="text-base text-[#31111A]">Pengiriman</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p><span className="text-[#6B4C55]">Kurir:</span> {order.shipCourierCode?.toUpperCase()}</p>
              <p><span className="text-[#6B4C55]">Layanan:</span> {order.shipServiceCode}</p>
              {order.shipEtd && <p><span className="text-[#6B4C55]">Estimasi:</span> {order.shipEtd}</p>}
            </CardContent>
          </Card>

          <Card className="border-[#E8D8DE]">
            <CardHeader>
              <CardTitle className="text-base text-[#31111A]">Item Pesanan ({order.items.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-[#F5EAF0]">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.productName} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#6B4C55]">
                        <Package className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#31111A]">{item.productName}</p>
                    <p className="text-xs text-[#6B4C55]">{item.variantName}</p>
                    <p className="text-xs text-[#6B4C55]">{item.quantity} x {formatCurrencyID(item.unitPrice)}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#31111A]">{formatCurrencyID(item.lineTotal)}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {order.notes && (
            <Card className="border-[#E8D8DE]">
              <CardHeader>
                <CardTitle className="text-base text-[#31111A]">Catatan Pembeli</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#6B4C55]">{order.notes}</p>
              </CardContent>
            </Card>
          )}

          <Card className="border-[#E8D8DE]">
            <CardContent className="space-y-2 pt-6">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B4C55]">Subtotal</span>
                <span>{formatCurrencyID(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B4C55]">Ongkos Kirim</span>
                <span>{formatCurrencyID(order.shippingFee)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-base font-bold text-[#31111A]">
                <span>Total</span>
                <span>{formatCurrencyID(order.total)}</span>
              </div>
            </CardContent>
          </Card>

          {nextAction && (
            <div className="flex justify-end">
              <Button
                variant="red"
                onClick={() => handleStatusUpdate(nextAction.status)}
                disabled={isUpdating}
              >
                {isUpdating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <nextAction.icon className="mr-2 h-4 w-4" />
                )}
                {nextAction.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
