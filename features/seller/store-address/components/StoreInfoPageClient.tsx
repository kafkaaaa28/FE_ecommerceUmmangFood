'use client';

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useStoreInfoPageController } from '../controllers/use-store-info-page-controller';
import { StoreAddressOverviewCard } from './StoreAddressOverviewCard';

export default function StoreInfoPageClient() {
  const { storeAddress, isLoading, isError } = useStoreInfoPageController();

  return (
    <main className="min-h-screen bg-[#F6F6F8] py-8">
      <div className="space-y-6 px-4 md:px-6 lg:px-8">
        <Card className="border-[#E8D8DE] bg-white">
          <CardHeader className="space-y-4">
            <Badge className="w-fit bg-[#8C0E28] text-white hover:bg-[#8C0E28]">Seller Store</Badge>
            <div className="space-y-2">
              <CardTitle className="text-3xl text-[#31111A]">Informasi toko dan origin pengiriman.</CardTitle>
              <CardDescription className="max-w-2xl text-base text-[#6B4C55]">Halaman ini menampilkan data store address yang dipakai frontend untuk identitas toko dan kalkulasi ongkir checkout.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild variant="red">
              <Link href="/seller/store/address">Kelola Alamat Toko</Link>
            </Button>
          </CardContent>
        </Card>

        {isLoading ? <div className="rounded-xl border border-[#E8D8DE] bg-white p-4 text-sm text-[#6B4C55]">Memuat informasi toko...</div> : null}
        {isError ? <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Gagal mengambil data store address.</div> : null}
        {!isLoading && !isError ? <StoreAddressOverviewCard address={storeAddress} title="Origin Toko" description="Data ini diambil lewat `useGetStoreAddress()` dan akan dipakai sebagai origin checkout." /> : null}
      </div>
    </main>
  );
}
