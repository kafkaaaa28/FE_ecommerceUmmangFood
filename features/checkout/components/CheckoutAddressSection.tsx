import Link from 'next/link';
import { MapPin } from 'lucide-react';
import AddressForm from '@/features/account/address/form/Address.form';
import type { AddressListItem } from '@/features/account/address/types/Address.type';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckoutAddressOptionCard } from './CheckoutAddressOptionCard';

type CheckoutAddressSectionProps = {
  isAuthenticated: boolean;
  isSessionLoading: boolean;
  isLoading: boolean;
  addresses: AddressListItem[];
  selectedAddressId: string;
  onSelectAddress: (addressId: string) => void;
};

export function CheckoutAddressSection({ isAuthenticated, isSessionLoading, isLoading, addresses, selectedAddressId, onSelectAddress }: CheckoutAddressSectionProps) {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#AA3D2F]" />
            Alamat Pengiriman
          </CardTitle>
          <CardDescription>Pilih alamat utama untuk pesanan ini. Anda bisa menambah alamat baru bila diperlukan.</CardDescription>
        </div>
        {isAuthenticated ? <AddressForm /> : null}
      </CardHeader>
      <CardContent>
        {isSessionLoading ? (
          <p className="text-sm text-muted-foreground">Memuat status akun...</p>
        ) : !isAuthenticated ? (
          <div className="rounded-2xl border border-dashed px-4 py-5 text-sm text-muted-foreground">
            Login terlebih dahulu agar alamat pengiriman bisa dipilih.
            <div className="mt-4">
              <Button asChild variant="red">
                <Link href="/login">Login untuk checkout</Link>
              </Button>
            </div>
          </div>
        ) : isLoading ? (
          <p className="text-sm text-muted-foreground">Memuat alamat tersimpan...</p>
        ) : addresses.length === 0 ? (
          <div className="rounded-2xl border border-dashed px-4 py-5 text-sm text-muted-foreground">Belum ada alamat tersimpan. Tambahkan alamat baru agar checkout bisa dilanjutkan.</div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {addresses.map((address) => (
              <CheckoutAddressOptionCard key={address.id} address={address} isSelected={address.id === selectedAddressId} onSelect={onSelectAddress} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
