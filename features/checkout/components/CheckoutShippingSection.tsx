import { Truck } from 'lucide-react';
import type { AddressListItem } from '@/features/account/address/types/Address.type';
import type { StoreAddress } from '@/features/seller/store-address/types/store-address.types';
import type { ShippingOption } from '@/features/shipping/types/shipping.types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrencyID } from '@/lib/utils/format';
import Image from 'next/image';

type CheckoutShippingSectionProps = {
  storeAddress: StoreAddress | null;
  storeAddressAreaLabel: string;
  isStoreAddressLoading: boolean;
  selectedAddress: AddressListItem | null;
  selectedCourier: string;
  onSelectCourier: (courier: string) => void;
  onCheckShipping: () => void;
  isCheckingShipping: boolean;
  canCheckShipping: boolean;
  options: ShippingOption[];
  selectedShippingOptionKey: string;
  onSelectShippingOption: (key: string) => void;
};

const COURIER_OPTIONS = [
  { value: 'jnt', label: 'J&T Express', logo: '/images/couriers/jnt.svg' },
  { value: 'jne', label: 'JNE', logo: '/images/couriers/jne.svg' },
  { value: 'sicepat', label: 'SiCepat', logo: '/images/couriers/sicepat.svg' },
  { value: 'spx', label: 'Shopee Express', logo: '/images/couriers/spx.svg' },
  { value: 'ninja', label: 'Ninja Xpress', logo: '/images/couriers/ninja.svg' },
];

export function CheckoutShippingSection({
  storeAddress,
  storeAddressAreaLabel,
  isStoreAddressLoading,
  selectedAddress,
  selectedCourier,
  onSelectCourier,
  onCheckShipping,
  isCheckingShipping,
  canCheckShipping,
  options,
  selectedShippingOptionKey,
  onSelectShippingOption,
}: CheckoutShippingSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Truck className="h-5 w-5 text-[#AA3D2F]" />
          Ongkos Kirim
        </CardTitle>
        <CardDescription>Origin diambil dari store address, lalu biaya kirim dihitung berdasarkan alamat tujuan dan total berat pesanan.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border bg-muted/30 p-4">
            <p className="text-sm font-medium text-foreground">Origin toko</p>
            {isStoreAddressLoading ? (
              <p className="mt-2 text-sm text-muted-foreground">Memuat store address...</p>
            ) : (
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{storeAddress ? `${storeAddress.storeName} | ${storeAddressAreaLabel}` : 'Store address belum tersedia.'}</p>
            )}
          </div>
          <div className="rounded-2xl border bg-muted/30 p-4">
            <p className="text-sm font-medium text-foreground">Tujuan pengiriman</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{selectedAddress ? `${selectedAddress.label} | ${selectedAddress.kecamatan}, ${selectedAddress.kota}` : 'Pilih alamat tujuan terlebih dahulu.'}</p>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Kurir</Label>
          <Select onValueChange={onSelectCourier} value={selectedCourier}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pilih kurir" />
            </SelectTrigger>
            <SelectContent>
              {COURIER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center gap-2">
                    <Image src={option.logo} alt={option.label} width={20} height={20} />
                    {option.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-end">
          <Button onClick={onCheckShipping} disabled={!canCheckShipping || isCheckingShipping} variant="outline">
            {isCheckingShipping ? 'Menghitung...' : 'Cek Ongkir'}
          </Button>
        </div>

        {options.length > 0 ? (
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Layanan tersedia</p>
            <div className="space-y-3">
              {options.map((option) => {
                const isSelected = option.key === selectedShippingOptionKey;

                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => onSelectShippingOption(option.key)}
                    className={`
    w-full rounded-2xl border p-4 text-left transition-all
    ${isSelected ? 'border-[#AA3D2F] bg-[#FFF7F2] ring-1 ring-[#AA3D2F]' : 'border-border hover:border-[#D8A18D] hover:bg-muted/30'}
  `}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-white p-2">
                        <Image src={`/images/couriers/${option.courierCode}.svg`} alt={option.courierName} width={32} height={32} className="h-auto w-auto object-contain" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-foreground">{option.courierName}</p>

                        <p className="mt-1 text-sm text-muted-foreground">
                          {option.serviceCode} • {option.serviceType}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">Estimasi {option.estimated}</p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-base font-bold text-foreground">{formatCurrencyID(option.price)}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed p-4 text-sm leading-6 text-muted-foreground">Setelah alamat tujuan dan origin toko tersedia, klik `Cek Ongkir` untuk menampilkan layanan pengiriman.</div>
        )}
      </CardContent>
    </Card>
  );
}
