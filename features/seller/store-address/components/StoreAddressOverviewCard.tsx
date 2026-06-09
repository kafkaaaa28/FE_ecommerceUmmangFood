import Link from 'next/link';
import { MapPin, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatStoreAddressArea } from '../lib/store-address.helpers';
import type { StoreAddress } from '../types/store-address.types';

type StoreAddressOverviewCardProps = {
  address: StoreAddress | null;
  title?: string;
  description?: string;
};

export function StoreAddressOverviewCard({ address, title = 'Alamat Toko Saat Ini', description = 'Origin ini akan dipakai sebagai titik pengiriman untuk kalkulasi ongkir checkout.' }: StoreAddressOverviewCardProps) {
  console.log('StoreAddressOverviewCard render with address:', address);
  return (
    <Card className="border-[#E8D8DE] bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#31111A]">
          <Store className="h-5 w-5 text-[#8C0E28]" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {address ? (
          <div className="space-y-4 rounded-xl border border-[#E8D8DE] bg-[#FFF9FB] p-4">
            <div>
              <p className="text-sm text-[#6B4C55]">Nama toko</p>
              <p className="font-semibold text-[#31111A]">{address.storeName}</p>
            </div>
            <div>
              <p className="text-sm text-[#6B4C55]">Label alamat</p>
              <p className="font-medium text-[#31111A]">{address.label}</p>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#8C0E28]" />
              <div>
                <p className="font-medium text-[#31111A]">{formatStoreAddressArea(address)}</p>
                <p className="text-sm text-[#6B4C55]">District ID: {address.originId ?? '-'}</p>
                <p className="text-sm text-[#6B4C55]">District Label: {address.originLabel ?? '-'}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 rounded-xl border border-dashed border-[#E8D8DE] bg-[#FFF9FB] p-4">
            <p className="text-sm text-[#6B4C55]">Belum ada alamat toko yang tersimpan. Atur dulu alamat toko agar origin pengiriman bisa dipakai di checkout.</p>
            <Button asChild variant="red">
              <Link href="/seller/store/address">Atur Alamat Toko</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
