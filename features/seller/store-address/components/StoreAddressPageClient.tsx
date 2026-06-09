'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Store } from 'lucide-react';
import { useStoreAddressFormController } from '../controllers/use-store-address-form-controller';
import { useGetStoreAddress } from '../hooks/use-store-address';
import { StoreAddressForm } from './StoreAddressForm';
import { StoreAddressOverviewCard } from './StoreAddressOverviewCard';

export default function StoreAddressPageClient() {
  const controller = useStoreAddressFormController();
  const { data: storeAddress } = useGetStoreAddress();

  return (
    <main className="min-h-screen bg-[#F6F6F8] py-8">
      <div className="space-y-6 px-4 md:px-6 lg:px-8">
        <Card className="border-[#E8D8DE] bg-white">
          <CardHeader className="space-y-4">
            <Badge className="w-fit bg-[#8C0E28] text-white hover:bg-[#8C0E28]">Seller Store</Badge>
            <div className="space-y-2">
              <CardTitle className="text-3xl text-[#31111A]">Atur alamat toko Anda.</CardTitle>
              <CardDescription className="max-w-2xl text-base text-[#6B4C55]">Halaman ini dipakai untuk menyimpan area utama toko berdasarkan district dari pencarian destination.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#E8D8DE] bg-[#FFF9FB] p-4">
              <div className="mb-3 flex items-center gap-3">
                <Store className="h-5 w-5 text-[#8C0E28]" />
                <p className="font-semibold text-[#31111A]">Nama dan label alamat</p>
              </div>
              <p className="text-sm text-[#6B4C55]">Gunakan nama toko dan label alamat yang mudah dikenali tim operasional.</p>
            </div>
            <div className="rounded-xl border border-[#E8D8DE] bg-[#FFF9FB] p-4">
              <div className="mb-3 flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#8C0E28]" />
                <p className="font-semibold text-[#31111A]">Pilih district dari destination</p>
              </div>
              <p className="text-sm text-[#6B4C55]">Cari area toko dengan destination search, lalu sistem akan menyimpan `districtId` ke backend.</p>
            </div>
          </CardContent>
        </Card>

        <StoreAddressOverviewCard address={storeAddress ?? null} />
        <StoreAddressForm {...controller} />
      </div>
    </main>
  );
}
