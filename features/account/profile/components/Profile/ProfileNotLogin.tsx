'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { UserRound, Package, Heart, MapPin, TicketPercent, LogIn } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
export const ProfileNotLogin = () => {
  return (
    <main className="pb-10 pt-6">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto">
          <Card className="overflow-hidden rounded-3xl border-[#E9D7DC] bg-white shadow-sm">
            <CardHeader className="border-b border-[#F1E4E7] bg-gradient-to-b from-[#FBECEF] to-white px-6 py-8 sm:px-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div>
                    <CardTitle className="text-2xl font-bold tracking-tight text-[#2B0B12]">Masuk untuk lihat akunmu</CardTitle>
                    <CardDescription className="mt-2 max-w-2xl text-sm leading-6 text-[#6B4A52]">Login untuk cek pesanan, simpan wishlist, kelola alamat pengiriman, dan nikmati promo eksklusif khusus member.</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="px-6 py-6 sm:px-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#F0E1E5] bg-[#FCF7F8] p-4 transition hover:border-[#8C0E28]/20 hover:bg-[#FAF1F3]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Package className="h-5 w-5 text-[#8C0E28]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#2B0B12]">Pesanan</h3>
                  <p className="mt-1 text-xs leading-5 text-[#6B4A52]">Pantau status pesanan dan riwayat belanja dengan mudah.</p>
                </div>

                <div className="rounded-2xl border border-[#F0E1E5] bg-[#FCF7F8] p-4 transition hover:border-[#8C0E28]/20 hover:bg-[#FAF1F3]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Heart className="h-5 w-5 text-[#8C0E28]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#2B0B12]">Wishlist</h3>
                  <p className="mt-1 text-xs leading-5 text-[#6B4A52]">Simpan produk favoritmu untuk dibeli nanti.</p>
                </div>

                <div className="rounded-2xl border border-[#F0E1E5] bg-[#FCF7F8] p-4 transition hover:border-[#8C0E28]/20 hover:bg-[#FAF1F3]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <MapPin className="h-5 w-5 text-[#8C0E28]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#2B0B12]">Alamat</h3>
                  <p className="mt-1 text-xs leading-5 text-[#6B4A52]">Atur alamat pengiriman agar checkout lebih cepat.</p>
                </div>

                <div className="rounded-2xl border border-[#F0E1E5] bg-[#FCF7F8] p-4 transition hover:border-[#8C0E28]/20 hover:bg-[#FAF1F3]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <TicketPercent className="h-5 w-5 text-[#8C0E28]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#2B0B12]">Promo Member</h3>
                  <p className="mt-1 text-xs leading-5 text-[#6B4A52]">Dapatkan voucher dan penawaran spesial untuk akunmu.</p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-2xl bg-[#8C0E28] text-white hover:bg-[#721021]">
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Masuk
                  </Link>
                </Button>
              </div>

              <p className="mt-4 text-xs text-[#7A5A61]">Dengan masuk, pengalaman belanja jadi lebih cepat, rapi, dan personal.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};
