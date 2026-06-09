'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGetSellerOrders } from '@/features/order/seller/hooks/use-seller-orders';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { formatCurrencyID } from '@/lib/utils/format';

const STATUS_TABS = [
  { label: 'Semua', value: '' },
  { label: 'Menunggu Pembayaran', value: 'PENDING_PAYMENT' },
  { label: 'Diproses', value: 'PROCESSING' },
  { label: 'Dikirim', value: 'SHIPPED' },
  { label: 'Selesai', value: 'COMPLETED' },
  { label: 'Dibatalkan', value: 'CANCELLED' },
];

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

export default function SellerOrdersClient() {
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetSellerOrders({ status: statusFilter || undefined, page, search: search || undefined });

  return (
    <main className="min-h-screen bg-[#F6F6F8] py-8">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#31111A]">Pesanan</h1>
          <p className="text-sm text-[#6B4C55]">Kelola semua pesanan dari pembeli.</p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((tab) => (
              <Button
                key={tab.value}
                variant={statusFilter === tab.value ? 'red' : 'outline'}
                size="sm"
                onClick={() => {
                  setStatusFilter(tab.value);
                  setPage(1);
                }}
              >
                {tab.label}
              </Button>
            ))}
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Cari pesanan..." className="pl-9" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i}>
                <CardHeader><Skeleton className="h-5 w-64" /></CardHeader>
                <CardContent><Skeleton className="h-4 w-40" /></CardContent>
              </Card>
            ))}
          </div>
        ) : data?.orders.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center text-muted-foreground">
              {statusFilter ? `Tidak ada pesanan dengan status "${STATUS_LABEL[statusFilter] ?? statusFilter}"` : 'Belum ada pesanan'}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {data?.orders.map((order) => (
              <Link key={order.id} href={`/seller/orders/${order.id}`}>
                <Card className="border-[#E8D8DE] cursor-pointer transition-colors hover:bg-[#F5EAF0]/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-base text-[#31111A]">{order.code}</CardTitle>
                      <p className="text-xs text-[#6B4C55]">
                        {new Date(order.createdAt).toLocaleDateString('id-ID', {
                          year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <Badge className={STATUS_BADGE[order.status] ?? ''}>
                      {STATUS_LABEL[order.status] ?? order.status}
                    </Badge>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <span className="text-sm text-[#6B4C55]">
                      {order._count.items} item
                    </span>
                    <span className="font-semibold text-[#31111A]">{formatCurrencyID(Number(order.total))}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}

            {data && data.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                  Sebelumnya
                </Button>
                <span className="text-sm text-muted-foreground">
                  Halaman {page} dari {data.totalPages}
                </span>
                <Button variant="outline" size="sm" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>
                  Selanjutnya
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
